const fs = require('fs');
const vm = require('vm');
const html = fs.readFileSync('index.html', 'utf8');
const categoryMatch = html.match(/function calculateCategoryScore\([\s\S]*?\n}\n\nfunction calculateTotalMark/);
const formatMatch = html.match(/function formatScore\([\s\S]*?\n}\n\nfunction calculateRanks/);
if (!categoryMatch || !formatMatch) {
  console.error('Required functions not found');
  process.exit(1);
}
const code = categoryMatch[0] + '\n' + formatMatch[0];
const sandbox = { console, Number, Math };
vm.createContext(sandbox);
vm.runInContext(code, sandbox);
const subject = {
  caWeight: 50,
  meWeight: 50,
  activities: [
    { selected: true, category: 'CA', points: 20, numSubs: 1, selectedSubs: ['1'] },
    { selected: true, category: 'CA', points: 10, numSubs: 1, selectedSubs: ['1'] },
    { selected: true, category: 'CA', points: 20, numSubs: 1, selectedSubs: ['1'] },
    { selected: true, category: 'CA', points: 10, numSubs: 1, selectedSubs: ['1'] },
    { selected: true, category: 'ME', points: 80, numSubs: 1, selectedSubs: ['1'] }
  ]
};
const student = { marks: { '1': { '1': { '1': 18 }, '2': { '1': 10 }, '3': { '1': 20 }, '4': { '1': 7 }, '5': { '1': 64 } } } };
const caScore = sandbox.calculateCategoryScore(student, subject, 'CA');
const meScore = sandbox.calculateCategoryScore(student, subject, 'ME');
const total = sandbox.calculateTotalMark(student, subject);
console.log(JSON.stringify({ caScore, meScore, total, formatted: sandbox.formatScore(total) }, null, 2));
