// Test file for Cal AI Dashboard
// This file verifies that all components are properly loaded

const fs = require('fs');
const path = require('path');

// Test 1: Check if all required files exist
console.log('=== Cal AI Dashboard Test Suite ===\n');

const requiredFiles = [
    'index.html',
    'styles.css',
    'app.js',
    'chart.min.js',
    'README.md'
];

console.log('Test 1: Checking required files...');
let allFilesExist = true;

requiredFiles.forEach(file => {
    const filePath = path.join(__dirname, file);
    const exists = fs.existsSync(filePath);
    console.log(`  ${exists ? '✓' : '✗'} ${file} - ${exists ? 'Found' : 'Missing'}`);
    if (!exists) allFilesExist = false;
});

console.log(`\nResult: ${allFilesExist ? 'PASSED' : 'FAILED'}\n`);

// Test 2: Verify HTML structure
console.log('Test 2: Verifying HTML structure...');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

const requiredElements = [
    { name: 'Mobile Navigation', pattern: 'class="mobile-nav"' },
    { name: 'Sidebar', pattern: 'class="sidebar"' },
    { name: 'Dashboard View', pattern: 'id="dashboard"' },
    { name: 'Meals View', pattern: 'id="meals"' },
    { name: 'Analytics View', pattern: 'id="analytics"' },
    { name: 'Settings View', pattern: 'id="settings"' },
    { name: 'Progress Rings', pattern: 'progress-ring' },
    { name: 'Goal Modal', pattern: 'id="goalModal"' },
    { name: 'Meal Modal', pattern: 'id="mealModal"' },
    { name: 'Chart.js reference', pattern: 'chart.min.js' },
    { name: 'App.js reference', pattern: 'app.js' },
    { name: 'Cal AI Branding', pattern: 'Cal AI' }
];

let htmlTestPassed = true;
requiredElements.forEach(element => {
    const found = html.includes(element.pattern);
    console.log(`  ${found ? '✓' : '✗'} ${element.name}`);
    if (!found) htmlTestPassed = false;
});

console.log(`\nResult: ${htmlTestPassed ? 'PASSED' : 'FAILED'}\n`);

// Test 3: Verify CSS includes key styles
console.log('Test 3: Verifying CSS styles...');
const css = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');

const requiredStyles = [
    { name: 'CSS Variables', pattern: ':root' },
    { name: 'Mobile Navigation', pattern: '.mobile-nav' },
    { name: 'Sidebar', pattern: '.sidebar' },
    { name: 'Progress Rings', pattern: '.progress-ring' },
    { name: 'Macro Cards', pattern: '.macro-card' },
    { name: 'Meal Cards', pattern: '.meal-card' },
    { name: 'Analytics Charts', pattern: '.chart-container' },
    { name: 'Modal Styles', pattern: '.modal-overlay' },
    { name: 'Toast Notifications', pattern: '.toast' },
    { name: 'Responsive Design', pattern: '@media' }
];

let cssTestPassed = true;
requiredStyles.forEach(style => {
    const found = css.includes(style.pattern);
    console.log(`  ${found ? '✓' : '✗'} ${style.name}`);
    if (!found) cssTestPassed = false;
});

console.log(`\nResult: ${cssTestPassed ? 'PASSED' : 'FAILED'}\n`);

// Test 4: Verify JavaScript functionality
console.log('Test 4: Verifying JavaScript functionality...');
const js = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');

const requiredFunctions = [
    { name: 'AppState', pattern: 'const AppState' },
    { name: 'DOM Elements', pattern: 'const DOM' },
    { name: 'Initialization', pattern: 'DOMContentLoaded' },
    { name: 'Navigation', pattern: 'function switchView' },
    { name: 'Data Loading', pattern: 'function loadData' },
    { name: 'Dashboard Update', pattern: 'function updateDashboard' },
    { name: 'Meal Rendering', pattern: 'function render' },
    { name: 'Charts', pattern: 'new Chart' },
    { name: 'Modal Functions', pattern: 'function openGoalModal' },
    { name: 'Toast Notifications', pattern: 'function showToast' }
];

let jsTestPassed = true;
requiredFunctions.forEach(func => {
    const found = js.includes(func.pattern);
    console.log(`  ${found ? '✓' : '✗'} ${func.name}`);
    if (!found) jsTestPassed = false;
});

console.log(`\nResult: ${jsTestPassed ? 'PASSED' : 'FAILED'}\n`);

// Summary
console.log('=== Test Summary ===');
const allTestsPassed = allFilesExist && htmlTestPassed && cssTestPassed && jsTestPassed;
console.log(`Overall Result: ${allTestsPassed ? '✓ ALL TESTS PASSED' : '✗ SOME TESTS FAILED'}`);

if (allTestsPassed) {
    console.log('\nThe Cal AI Dashboard is ready for deployment!');
    console.log('\nTo view the dashboard:');
    console.log('1. Open index.html in a web browser');
    console.log('2. Or deploy using: npm run deploy');
}

process.exit(allTestsPassed ? 0 : 1);
