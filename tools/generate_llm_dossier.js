#!/usr/bin/env node
/**
 * ============================================================================
 * THE TRADING FLOOR CHAMPIONSHIP — LLM CODEBASE DOSSIER GENERATOR
 * ============================================================================
 * Generates a single, self-contained, bug-hunting-ready Markdown dossier
 * (`CODEBASE_LLM_DOSSIER.md`) containing:
 *   1. Architecture & Bug-Hunting Audit Checklist
 *   2. Repository Directory Tree & File Inventory (Lines, Bytes, ~Tokens)
 *   3. Automated Static Symbol Index (REST Routes, WS Message Types, Exports)
 *   4. Full Source Code with Exact Line Numbers for Every Core File
 *
 * Usage:
 *   node tools/generate_llm_dossier.js            # Generates CODEBASE_LLM_DOSSIER.md
 *   node tools/generate_llm_dossier.js --split    # Also writes chunked dossier_parts/
 *   node tools/generate_llm_dossier.js --no-tests # Excludes tests/ to save tokens
 *   node tools/generate_llm_dossier.js --out=FILE # Custom output file path
 * ============================================================================
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const SHOULD_SPLIT = args.includes('--split');
const INCLUDE_TESTS = !args.includes('--no-tests');
const outArg = args.find((a) => a.startsWith('--out='));
const OUTPUT_FILE = outArg
  ? path.resolve(ROOT, outArg.slice(6))
  : path.join(ROOT, 'CODEBASE_LLM_DOSSIER.md');

const EXCLUDED_DIRS = new Set([
  'node_modules',
  '.git',
  'logs',
  'dossier_parts',
  '.vscode',
  '.idea',
  '.kiro'
]);

const EXCLUDED_FILES = new Set([
  'package-lock.json',
  'CODEBASE_LLM_DOSSIER.md',
  path.basename(OUTPUT_FILE)
]);

// Runtime / large cache data files to summarize rather than inline verbatim
const SUMMARIZE_ONLY_FILES = new Set([
  'data/live_game_state.json',
  'data/real_news_cache.json'
]);

const ALLOWED_EXTENSIONS = new Set([
  '.js', '.html', '.css', '.json', '.md', '.bat', '.ps1', '.txt'
]);

function normalizeRel(absPath) {
  return path.relative(ROOT, absPath).replace(/\\/g, '/');
}

function collectFiles(dir, result = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    const rel = normalizeRel(full);

    if (entry.isDirectory()) {
      if (EXCLUDED_DIRS.has(entry.name)) continue;
      if (rel === 'data/checkpoints') continue;
      if (!INCLUDE_TESTS && rel === 'tests') continue;
      collectFiles(full, result);
    } else if (entry.isFile()) {
      if (EXCLUDED_FILES.has(entry.name)) continue;
      if (entry.name.startsWith('.gitkeep')) continue;
      const ext = path.extname(entry.name).toLowerCase();
      if (!ALLOWED_EXTENSIONS.has(ext)) continue;
      result.push({ full, rel, ext });
    }
  }
  return result;
}

function langFromExt(ext) {
  switch (ext) {
    case '.js': return 'javascript';
    case '.html': return 'html';
    case '.css': return 'css';
    case '.json': return 'json';
    case '.md': return 'markdown';
    case '.bat': return 'bat';
    case '.ps1': return 'powershell';
    default: return 'text';
  }
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function numberLines(content) {
  const lines = content.split(/\r?\n/);
  const width = String(lines.length).length;
  return {
    lineCount: lines.length,
    numbered: lines
      .map((line, i) => `L${String(i + 1).padStart(width, '0')}: ${line}`)
      .join('\n')
  };
}

function buildDirectoryTree(files) {
  const tree = {};
  for (const f of files) {
    const parts = f.rel.split('/');
    let cur = tree;
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      if (i === parts.length - 1) {
        cur[p] = null;
      } else {
        if (!cur[p]) cur[p] = {};
        cur = cur[p];
      }
    }
  }

  const lines = ['TheTradingFLoor/'];
  function walk(node, prefix) {
    const keys = Object.keys(node).sort((a, b) => {
      const aDir = node[a] !== null;
      const bDir = node[b] !== null;
      if (aDir !== bDir) return aDir ? -1 : 1;
      return a.localeCompare(b);
    });
    keys.forEach((k, idx) => {
      const isLast = idx === keys.length - 1;
      const connector = isLast ? '└── ' : '├── ';
      const isDir = node[k] !== null;
      lines.push(`${prefix}${connector}${k}${isDir ? '/' : ''}`);
      if (isDir) {
        walk(node[k], prefix + (isLast ? '    ' : '│   '));
      }
    });
  }
  walk(tree, '');
  return lines.join('\n');
}

function extractStaticIndex() {
  const serverPath = path.join(ROOT, 'server.js');
  const appPath = path.join(ROOT, 'public', 'app.js');
  const serverCode = fs.existsSync(serverPath) ? fs.readFileSync(serverPath, 'utf8') : '';
  const appCode = fs.existsSync(appPath) ? fs.readFileSync(appPath, 'utf8') : '';

  const restRoutes = [];
  const routeRegex = /app\.(get|post|put|delete)\(\s*['"`]([^'"`]+)['"`]/g;
  let m;
  while ((m = routeRegex.exec(serverCode)) !== null) {
    restRoutes.push(`${m[1].toUpperCase()} ${m[2]}`);
  }

  const serverWsCases = new Set();
  const wsCaseRegex = /case\s+['"]([A-Z0-9_]+)['"]\s*:/g;
  while ((m = wsCaseRegex.exec(serverCode)) !== null) {
    serverWsCases.add(m[1]);
  }
  const wsActionRegex = /data\.action\s*===\s*['"]([A-Z0-9_]+)['"]/g;
  while ((m = wsActionRegex.exec(serverCode)) !== null) {
    serverWsCases.add(m[1]);
  }

  const clientWsCases = new Set();
  while ((m = wsCaseRegex.exec(appCode)) !== null) {
    clientWsCases.add(m[1]);
  }

  return {
    restRoutes: Array.from(new Set(restRoutes)),
    serverWsCases: Array.from(serverWsCases).sort(),
    clientWsCases: Array.from(clientWsCases).sort()
  };
}

function groupCategory(rel) {
  if (rel === 'server.js' || rel.startsWith('server/') || rel === 'package.json') {
    return 'BACKEND';
  }
  if (rel === 'public/index.html' || rel === 'public/style.css') {
    return 'FRONTEND_MARKUP_CSS';
  }
  if (rel.startsWith('public/')) {
    return 'FRONTEND_JS';
  }
  if (rel.startsWith('tests/') || rel.startsWith('tools/')) {
    return 'TESTS_TOOLS';
  }
  return 'DOCS_DATA';
}

function main() {
  const files = collectFiles(ROOT);
  const generatedAt = new Date().toISOString();
  const staticIndex = extractStaticIndex();

  // Prioritize code files first, docs/data after
  const priorityOrder = {
    BACKEND: 1,
    FRONTEND_MARKUP_CSS: 2,
    FRONTEND_JS: 3,
    TESTS_TOOLS: 4,
    DOCS_DATA: 5
  };
  files.sort((a, b) => {
    const pa = priorityOrder[groupCategory(a.rel)];
    const pb = priorityOrder[groupCategory(b.rel)];
    if (pa !== pb) return pa - pb;
    return a.rel.localeCompare(b.rel);
  });

  const entries = [];
  let totalBytes = 0;
  let totalLines = 0;

  for (const f of files) {
    const stat = fs.statSync(f.full);
    if (SUMMARIZE_ONLY_FILES.has(f.rel)) {
      const summaryText = `// [SUMMARIZED RUNTIME/CACHE FILE: ${f.rel} (${formatSize(stat.size)}) — omitted verbatim to preserve LLM context budget]`;
      entries.push({
        ...f,
        bytes: stat.size,
        lineCount: 0,
        tokensEst: Math.ceil(summaryText.length / 4),
        body: summaryText,
        summarized: true
      });
      continue;
    }

    const raw = fs.readFileSync(f.full, 'utf8');
    const { lineCount, numbered } = numberLines(raw);
    totalBytes += stat.size;
    totalLines += lineCount;

    entries.push({
      ...f,
      bytes: stat.size,
      lineCount,
      tokensEst: Math.ceil(numbered.length / 4),
      body: numbered,
      summarized: false
    });
  }

  const totalTokensEst = entries.reduce((sum, e) => sum + e.tokensEst, 0);

  const inventoryRows = entries
    .map((e) => `| \`${e.rel}\` | ${e.summarized ? '*(summarized)*' : e.lineCount} | ${formatSize(e.bytes)} | ~${e.tokensEst.toLocaleString()} |`)
    .join('\n');

  const header = `# THE TRADING FLOOR CHAMPIONSHIP — COMPLETE LLM BUG-HUNTING DOSSIER

> **Generated**: ${generatedAt}  
> **Included Files**: ${entries.length}  
> **Total Source Lines**: ${totalLines.toLocaleString()}  
> **Total Raw Size**: ${formatSize(totalBytes)}  
> **Estimated Token Count**: ~${totalTokensEst.toLocaleString()} tokens  

---

## 1. Prompt & Audit Checklist for Reviewing LLMs

You are reviewing **The Trading Floor Championship** — a local-LAN, offline-first, real-time multiplayer stock market simulation platform built on **Node.js + Express + WebSockets (\`ws\`)** with a **vanilla HTML/CSS/JS** single-page application (\`public/index.html\`, \`public/app.js\`, \`public/style.css\`).

When auditing this codebase for bugs, race conditions, security flaws, or UI defects, inspect:
1. **Authoritative Server Math & Accounting (\`server.js\`, \`server/accounting.js\`)**:
   - Integer/floating-point rounding on 10 bps fees, cash deductions, weighted average buy price, and \`LIQUIDATE_ALL\`.
   - Daily vs. Cumulative P&L isolation across multi-day transitions (\`dayOpeningValuation\`).
2. **State Machine & Concurrency (\`server/state_machine.js\`, \`server.js\`)**:
   - Setup lock immutability (\`configLocked\`), \`STANDBY\` / \`COUNTDOWN\` / \`LIVE\` / \`PAUSED\` / \`DAY_COMPLETED\` / \`WINNER_ANNOUNCEMENT\` / \`RESET\` transitions.
   - Double-click / 200ms order debounce, concurrent day conclusion guards, and checkpoint restoration (\`isPaused = true\` invariant).
3. **WebSocket Protocol & Role Isolation (\`server.js\`, \`public/app.js\`)**:
   - Ensure \`TRADER\` and \`PROJECTOR\` clients never receive private \`beta\`, \`volatility\`, or unpublished news impact percentages.
   - Verify every client-sent \`ws.send\` action has a matching server handler and unlocks UI action buttons (\`applyActionContractLock\` / \`releaseActionContractLock\`, \`ACTION_REJECTED\` catch-all).
4. **Circuit Breakers & Market Engine (\`server/market_engine.js\`, \`server.js\`)**:
   - Directional halt logic (+20% blocks BUY, allows SELL; -20% blocks SELL, allows BUY), counter-flow liquidity recovery, and stock-level isolation.
5. **Frontend DOM, Canvas Charts & Projector Responsiveness (\`public/index.html\`, \`public/app.js\`, \`public/style.css\`)**:
   - Duplicate DOM IDs, broken/unclosed tags, \`null\` element dereferences, memory/interval leaks, canvas resize handling, and 4:3 / 16:9 / 4K zero-scroll invariants.
6. **Security & Exports (\`server/sanitizer.js\`, \`server.js\`)**:
   - CSV formula injection escaping (\`=\`, \`+\`, \`-\`, \`@\`), HTML escaping (\`escapeHtml\`), and unauthenticated API gating (\`403\`).

---

## 2. Repository Directory Tree

\`\`\`text
${buildDirectoryTree(files)}
\`\`\`

---

## 3. File Inventory & Token Budget

| File Path | Lines | Size | Est. Tokens |
| :--- | ---: | ---: | ---: |
${inventoryRows}

---

## 4. Extracted Protocol & API Index

### REST Endpoints (\`server.js\`)
${staticIndex.restRoutes.map((r) => `- \`${r}\``).join('\n') || '- *(none detected)*'}

### Server WebSocket Inbound Handlers (\`server.js\`)
${staticIndex.serverWsCases.map((c) => `- \`${c}\``).join('\n') || '- *(none detected)*'}

### Client WebSocket Message Handlers (\`public/app.js\`)
${staticIndex.clientWsCases.map((c) => `- \`${c}\``).join('\n') || '- *(none detected)*'}

---

## 5. Complete Line-Numbered Source Code

`;

  function formatSection(entry) {
    const fence = entry.ext === '.md' ? '````' : '```';
    const lang = entry.summarized ? 'text' : langFromExt(entry.ext);
    return [
      `### FILE: \`${entry.rel}\` (${entry.summarized ? 'Summarized' : `${entry.lineCount} lines`}, ${formatSize(entry.bytes)})`,
      '',
      `${fence}${lang}`,
      entry.body,
      `${fence}`,
      ''
    ].join('\n');
  }

  const fullContent = header + entries.map(formatSection).join('\n');
  fs.writeFileSync(OUTPUT_FILE, fullContent, 'utf8');

  console.log(`✅ Generated full dossier: ${normalizeRel(OUTPUT_FILE)}`);
  console.log(`   Files: ${entries.length} | Lines: ${totalLines.toLocaleString()} | Size: ${formatSize(Buffer.byteLength(fullContent, 'utf8'))} | Est. Tokens: ~${totalTokensEst.toLocaleString()}`);

  if (SHOULD_SPLIT) {
    const partsDir = path.join(ROOT, 'dossier_parts');
    if (!fs.existsSync(partsDir)) fs.mkdirSync(partsDir, { recursive: true });

    const buckets = {
      'PART_1_BACKEND.md': entries.filter((e) => groupCategory(e.rel) === 'BACKEND'),
      'PART_2_FRONTEND_HTML_CSS.md': entries.filter((e) => groupCategory(e.rel) === 'FRONTEND_MARKUP_CSS'),
      'PART_3_FRONTEND_JS.md': entries.filter((e) => groupCategory(e.rel) === 'FRONTEND_JS'),
      'PART_4_TESTS_TOOLS_DOCS.md': entries.filter((e) => ['TESTS_TOOLS', 'DOCS_DATA'].includes(groupCategory(e.rel)))
    };

    for (const [partName, partEntries] of Object.entries(buckets)) {
      const partTokens = partEntries.reduce((s, e) => s + e.tokensEst, 0);
      const partBody = [
        `# THE TRADING FLOOR CHAMPIONSHIP — ${partName.replace('.md', '')}`,
        `> Generated: ${generatedAt} | Files: ${partEntries.length} | Est. Tokens: ~${partTokens.toLocaleString()}`,
        '',
        partEntries.map(formatSection).join('\n')
      ].join('\n');
      const partPath = path.join(partsDir, partName);
      fs.writeFileSync(partPath, partBody, 'utf8');
      console.log(`   📄 Split part: dossier_parts/${partName} (~${partTokens.toLocaleString()} tokens)`);
    }
  }
}

main();
