// ============================================================================
// VERIFICATION SUITE: DEVELOPER PROFILE & DYNAMIC ACADEMIC PROGRESSION
// Architect: Ved Maheshbhai Mangukiya
// ============================================================================

const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log("\n===============================================================");
console.log(" 🎓 TESTING DEVELOPER PROFILE & DYNAMIC ACADEMIC PROGRESSION");
console.log("===============================================================\n");

const htmlPath = path.join(__dirname, '../public/index.html');
const appJsPath = path.join(__dirname, '../public/app.js');
const styleCssPath = path.join(__dirname, '../public/style.css');

const html = fs.readFileSync(htmlPath, 'utf8');
const appJs = fs.readFileSync(appJsPath, 'utf8');
const styleCss = fs.readFileSync(styleCssPath, 'utf8');

// 1. Verify Project Ownership Clarity
console.log("--- 1. PROJECT OWNERSHIP & INDEPENDENT ENGINEERING CLARITY ---");
assert(html.includes('100% Independent Personal Project • Sole Developer &amp; Architect'), 'Ownership banner title must exist');
assert(html.includes('is an independently conceptualised, designed, and developed personal software engineering project created entirely by <strong>Ved Mangukiya</strong>'), 'Ownership description must clearly state sole independent development');
assert(html.includes('Academic affiliations mentioned herein represent the developer\'s personal educational journey and background'), 'Affiliation must be clearly stated as personal background only');
console.log("  ✅ PASS: 100% independent ownership clearly established without defensive wording");

// 2. Verify Academic Elements in HTML
console.log("\n--- 2. REQUIRED DOM ELEMENTS IN INDEX.HTML ---");
const requiredIds = [
  'developerInfoModal',
  'devMonogramAvatar',
  'devSuratClockChip',
  'devCloseModalBtn',
  'devDynamicYearTitle',
  'devDynamicProgressionBadge',
  'devExamCountdownPill',
  'devDegreeProgressBar',
  'devDegreeProgressLabel',
  'devTimelineNavPills',
  'devSemesterDetailBox',
  'devPhilosophySection',
  'devSecretArchitectDrawer',
  'devSecretUnlockStatus'
];

requiredIds.forEach(id => {
  assert(html.includes(`id="${id}"`), `DOM element #${id} must exist in index.html`);
  console.log(`  ✅ PASS: #${id} exists`);
});

// 3. Verify Academic Progression Logic in app.js
console.log("\n--- 3. ACADEMIC PROGRESSION ENGINE LOGIC & DATE PROGRESSION ---");
// Extract and evaluate progression function in a clean context
const sandbox = {
  window: {},
  document: {
    addEventListener: () => {},
    getElementById: () => null
  },
  Date: global.Date
};

// Safely test the progression logic by extracting ACADEMIC_PROGRESSION_DATA and calculateAcademicProgression
const vm = require('vm');
const scriptCode = `
${appJs.slice(appJs.indexOf('const ACADEMIC_PROGRESSION_DATA = {'), appJs.indexOf('function updateDeveloperSuratTime()'))}
this.ACADEMIC_PROGRESSION_DATA = ACADEMIC_PROGRESSION_DATA;
this.calculateAcademicProgression = calculateAcademicProgression;
`;
vm.runInNewContext(scriptCode, sandbox);

const progData = sandbox.ACADEMIC_PROGRESSION_DATA;
const calcProg = sandbox.calculateAcademicProgression;

assert.strictEqual(progData.totalSemesters, 8, "Must track 8 full semesters");
assert.strictEqual(progData.stages.length, 8, "Must define 8 stages");
assert.strictEqual(progData.stages[0].isConfirmed, true, "Sem 1 exam must be marked confirmed");
assert.strictEqual(progData.stages[0].examStartDate, "2027-01-01", "Sem 1 exam must start on 1 January 2027");
assert.strictEqual(progData.stages[0].subjects.length, 6, "Sem 1 must contain all 6 core subjects");

// Test Current State (2026)
const state2026 = calcProg(new Date("2026-11-29T10:00:00+05:30"));
assert.strictEqual(state2026.activeStage.semNumber, 1, "In Nov 2026, active semester must be 1");
assert.strictEqual(state2026.progressionYear, "First Year", "In Nov 2026, year must be First Year");
assert(state2026.daysToSem1Exam > 0, "In Nov 2026, days to exam must be positive");
assert.strictEqual(state2026.statusBadgeText, "CONFIRMED GTU SCHEDULE", "Sem 1 badge must be confirmed schedule");
console.log(`  ✅ PASS: Nov 2026 State -> ${state2026.statusTitle} (${state2026.daysToSem1Exam} days to 1 Jan 2027 exams)`);

// Test Semester 2 (Early 2027)
const state2027 = calcProg(new Date("2027-03-01T10:00:00+05:30"));
assert.strictEqual(state2027.activeStage.semNumber, 2, "In March 2027, active semester must be 2");
assert.strictEqual(state2027.progressionYear, "First Year", "In March 2027, year must be First Year");
assert.strictEqual(state2027.percentComplete, 25, "In Sem 2, progress must be 25%");
console.log(`  ✅ PASS: Mar 2027 State -> ${state2027.statusTitle} (${state2027.percentComplete}% progress)`);

// Test Second Year (Late 2027)
const stateY2 = calcProg(new Date("2027-09-15T10:00:00+05:30"));
assert.strictEqual(stateY2.activeStage.semNumber, 3, "In Sep 2027, active semester must be 3");
assert.strictEqual(stateY2.progressionYear, "Second Year", "In Sep 2027, year must be Second Year");
console.log(`  ✅ PASS: Sep 2027 State -> ${stateY2.statusTitle} (Second Year)`);

// Test Third Year (Late 2028)
const stateY3 = calcProg(new Date("2028-10-01T10:00:00+05:30"));
assert.strictEqual(stateY3.activeStage.semNumber, 5, "In Oct 2028, active semester must be 5");
assert.strictEqual(stateY3.progressionYear, "Third Year", "In Oct 2028, year must be Third Year");
console.log(`  ✅ PASS: Oct 2028 State -> ${stateY3.statusTitle} (Third Year)`);

// Test Fourth Year Honours (Late 2029)
const stateY4 = calcProg(new Date("2029-10-01T10:00:00+05:30"));
assert.strictEqual(stateY4.activeStage.semNumber, 7, "In Oct 2029, active semester must be 7");
assert.strictEqual(stateY4.progressionYear, "Fourth Year (Honours)", "In Oct 2029, year must be Fourth Year Honours");
console.log(`  ✅ PASS: Oct 2029 State -> ${stateY4.statusTitle} (Fourth Year Honours)`);

// Test Graduation (July 2030)
const stateGrad = calcProg(new Date("2030-07-01T10:00:00+05:30"));
assert.strictEqual(stateGrad.isGraduated, true, "In July 2030, must be graduated");
assert.strictEqual(stateGrad.percentComplete, 100, "In July 2030, progress must be 100%");
assert(stateGrad.statusTitle.includes("Graduate"), "Title must state Graduate");
console.log(`  ✅ PASS: July 2030 State -> ${stateGrad.statusTitle} (${stateGrad.statusBadgeText})`);

// 4. Verify CSS Styles
console.log("\n--- 4. CSS STYLING & ANIMATION RULES ---");
assert(styleCss.includes('.dev-monogram-circle'), '.dev-monogram-circle must exist in style.css');
assert(styleCss.includes('.dev-sem-pill'), '.dev-sem-pill must exist in style.css');
assert(styleCss.includes('.dev-progress-track'), '.dev-progress-track must exist in style.css');
assert(styleCss.includes('.dev-semester-detail-card'), '.dev-semester-detail-card must exist in style.css');
assert(styleCss.includes('@keyframes devDrawerSlide'), '@keyframes devDrawerSlide must exist in style.css');
console.log("  ✅ PASS: All developer profile and academic timeline CSS classes verified");

console.log("\n===============================================================");
console.log(" 🏆 ALL DEVELOPER PROFILE & PROGRESSION TESTS PASSED 100%!");
console.log("===============================================================\n");
