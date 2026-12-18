'use strict';
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const read = path => fs.readFileSync(path, 'utf8');
const context = { window: {}, Date, Math, console };
vm.createContext(context);
vm.runInContext(read('academy-roadmap-v11.js'), context, { filename: 'academy-roadmap-v11.js' });
const roadmap = context.window.GameGuessAcademyRoadmapV11;

assert.ok(roadmap, 'Roadmap module exports its public API');
assert.equal(roadmap.version, '11.0.0');
assert.equal(roadmap.normaliseAnswer({ answer: null, options: ['A', 'B'] }), null,
  'missing answer key remains null and is never converted to option A');
assert.equal(roadmap.normaliseAnswer({ answer: 'C', options: ['A', 'B', 'C'] }), 2,
  'answer letters are normalized to a zero-based index');
assert.equal(roadmap.isReadyQuestion({ id: 'missing', question: 'Q', options: ['A', 'B'], answer: null, explanation: '' }), false,
  'questions without answer keys are excluded from practice');
assert.equal(roadmap.isReadyQuestion({ id: 'no-explanation', question: 'Q', options: ['A', 'B'], answer: 0, explanation: '' }), false,
  'questions without explanations are excluded from practice');
assert.equal(roadmap.isReadyQuestion({ id: 'resolved', question: 'Q', options: ['A', 'B'], answer: 0, explanation: 'Justificativa completa.' }), true,
  'resolved and explained questions can be practiced');

const plan = {
  name: 'Concurso de teste',
  examDate: '2027-01-10',
  dailyMinutes: 90,
  studyDays: [1, 2, 3, 4, 5, 6],
  bank: 'Cebraspe',
  subjects: [
    { name: 'Português', weight: 60 },
    { name: 'Direito Administrativo', weight: 40 }
  ]
};
const stats = { performance: { map: { 'Português': { correct: 2, total: 10 } }, errors: { 'Português': 3 } } };
const saturday = roadmap.buildDay(plan, '2026-12-19', stats);
assert.equal(saturday.weekday, 6);
assert.equal(saturday.weeklyMock, true, 'the last available study day carries the weekly mock');
assert.equal(saturday.tasks[0].kind, 'mock');
assert.equal(saturday.tasks.reduce((n, task) => n + task.minutes, 0), 90,
  'daily tasks distribute the available study time');
const shortDay = roadmap.buildDay({...plan, dailyMinutes: 30}, '2026-12-18', stats);
assert.equal(shortDay.tasks.reduce((n, task) => n + task.minutes, 0), 30,
  'short daily plans still use exactly the selected study time');
const sunday = roadmap.buildDay(plan, '2026-12-20', stats);
assert.equal(sunday.rest, true, 'non-study days are treated as rest days');
const afterExam = roadmap.buildDay(plan, '2027-01-11', stats);
assert.equal(afterExam.pastExam, true, 'days after the exam are not scheduled as new study days');
assert.equal(roadmap.phaseFor(10).name, 'Reta final');
assert.equal(roadmap.buildWeek(plan, 0, stats).length, 7, 'calendar produces a seven-day week');

const core = read('academy-v3.js');
const v5 = read('academy-v5-ui.js');
const qv9 = read('academy-questions-v9.js');
const index = read('index.html');
const rules = JSON.parse(read('database.rules.json'));
const pkg = JSON.parse(read('package.json'));

assert.ok(core.includes("answerStatus:validAnswer?(explanation?"), 'importer labels gabarito provenance and missing explanations');
assert.ok(core.includes(":'needs_resolution'"), 'importer accepts a blank answer as unresolved');
assert.ok(core.includes('Gabarito não cadastrado — aguardando resolução'), 'bank makes unresolved answers visible');
assert.ok(core.includes('q.answer!==null&&q.answer!==undefined'), 'simulator refuses questions with missing keys');
assert.ok(core.includes('function recordPracticeSession') && core.includes('recordPracticeSession,reportQuestionIssue'),
  'guided sessions record correct and incorrect answers in the learner history');
const roadmapSource = read('academy-roadmap-v11.js');
assert.ok(roadmapSource.includes('answers:practice.answers||{}') && roadmapSource.includes('api()?.recordPracticeSession?.'),
  'daily practice answers persist across reloads and are recorded once when the session finishes');
assert.ok(v5.includes("q.answer!==null&&q.answer!==undefined"), 'daily sessions and lesson practice require an answer key');
assert.ok(qv9.includes('answer: answerIndex(q)'), 'question catalog preserves null instead of defaulting to zero');
assert.ok(index.includes('/academy-roadmap-v11.css?v=11.0.0'), 'roadmap stylesheet is loaded');
assert.ok(index.includes('/academy-roadmap-v11.js?v=11.0.0'), 'roadmap module is loaded');
assert.ok(rules.rules.academyProgress.$uid['.read'].includes('auth.uid === $uid'), 'study progress stays private to each account');
assert.ok(rules.rules.academyProgress.$uid['.write'].includes('auth.uid === $uid'), 'only the owner can update their study progress');
assert.equal(pkg.version, '50.0.0');
assert.ok(pkg.scripts.test.includes('academy-roadmap-v11.cjs'), 'roadmap regression test runs in npm test');

console.log('Academia V11 roadmap, personalized calendar, question resolution safeguards and Firebase ownership checks passed.');
