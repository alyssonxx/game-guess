'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');

const context={window:{}};
vm.runInNewContext(read('academy-v6-focus-content.js'),context);
const pack=context.window.GameGuessAcademyFocusV6;
assert.ok(pack,'V6 focus pack exported');
assert.equal(pack.target.id,'ti-support-infra');
assert.equal(pack.target.questionGoal,500);
assert.equal(pack.lessons.length,10);
assert.equal(pack.questions.length,60);
assert.ok(pack.lessons.every(l=>l.sections.length===3&&l.goal&&l.summary.length>=3),'all lessons are structured');
assert.ok(pack.questions.every(q=>q.origin==='autoral'&&q.source==='Game Guess — questão autoral'&&q.license==='Autoral'),'authorship and license are explicit');
assert.ok(pack.questions.every(q=>q.reviewStatus==='pending_review'),'new AI-authored questions require explicit review');
assert.ok(pack.questions.every(q=>q.sourceUrl===''||/^https?:\/\//.test(q.sourceUrl)),'question URLs must be verifiable');
const distribution=[0,1,2,3].map(i=>pack.questions.filter(q=>q.answer===i).length);
assert.deepEqual(distribution,[15,15,15,15],'correct-answer positions are balanced in the source pack');
for(const q of pack.questions){
 assert.equal(q.options.length,4,'four alternatives: '+q.id);
 assert.equal(q.optionExplanations.length,4,'feedback for each alternative: '+q.id);
 assert.ok(q.answer>=0&&q.answer<q.options.length,'valid answer index: '+q.id);
}

const core=read('academy-v3.js');
const ui=read('academy-v5-ui.js');
const firebase=read('firebase.js');
const html=read('index.html');
const css=read('academy-v6.css');
const rules=JSON.parse(read('database.rules.json'));
const pkg=JSON.parse(read('package.json'));

assert.ok(core.includes('function recordPracticeAttempt'),'practice error-recording API exists');
assert.ok(ui.includes('recordPracticeAttempt?.(q,selected'),'lesson/daily practice writes to shared error book');
assert.ok(core.includes('updateMistakeBook'),'practice uses the same spaced error-book rules as exams');
assert.ok(core.includes('version:6')&&core.includes('learning:state.learning||{}')&&core.includes('activeSim:state.activeSim||null'),'backup V6 exports unified learning and active exam');
assert.ok(core.includes("d.learning||d.v5Progress")&&core.includes('state.activeSim=d.activeSim||state.activeSim'),'backup restore includes lesson/cards/syllabus and resumable exam');
assert.ok(core.includes('function persistSimState')&&core.includes('function resumeSim'),'timed exam persists and resumes');
assert.ok(core.includes('deadlineAt:duration?Date.now()+duration*60000:0'),'exam uses absolute whole-test deadline');
assert.ok(core.includes('data-g3goto')&&core.includes('id="g3bookmark"')&&core.includes('id="g3report"'),'exam map, bookmark and report controls exist');
assert.ok(core.includes('questionTimes:current.questionTimes')&&core.includes('scorePenalty:penalty'),'results store per-question time and penalty');
assert.ok(core.includes('function trackQuestionTime(force=false)'),'time tracking closes a question interval before navigation');
assert.ok(core.includes("if($('g3quiz'))$('g3quiz').innerHTML"),'simulator can finish while user is on another screen');
assert.ok(core.includes('function randomizeQuestion(q)'),'answer/explanation pair randomizer exists');
const randomizerSource=core.match(/function randomizeQuestion\(q\)\{[^\n]+\}/);
assert.ok(randomizerSource,'randomizer function can be tested');
const randomize=new Function('Math',randomizerSource[0]+';return randomizeQuestion;')(Math);
const sample={id:'random-test',options:['wrong A','right B','wrong C','wrong D'],answer:1,optionExplanations:['why A','why B','why C','why D']};
const seen=new Set();
for(let i=0;i<120;i++){
 const q=randomize(sample);
 assert.equal(q.options[q.answer],'right B','shuffling must preserve the correct option');
 assert.equal(q.optionExplanations[q.answer],'why B','shuffling must preserve matching explanation');
 seen.add(q.answer);
}
assert.ok(seen.size>1,'correct answer letter must vary at runtime');

assert.ok(core.includes("reviewStatus:'pending_review'"),'user-imported questions are initially pending review');
assert.ok(core.includes('function approveImportedQuestion(id)')&&core.includes('approvedQuestionIds'),'review approval persists for bundled and imported questions');
assert.ok(core.includes("q.reviewStatus!=='pending_review'"),'unreviewed questions cannot enter exams');
assert.ok(core.includes('focusNames')&&core.includes('weights[q.subject]'),'exam question selection honors target focus and subject weights');
assert.ok(ui.includes('function todayView(c)')&&ui.includes('function buildTodaySession()'),'daily study session builder exists');
assert.ok(ui.includes('questionItems,questionIndex')&&ui.includes('s.questionItems'),'daily question order and selected alternatives survive resume');
assert.ok(ui.includes("['today','Hoje'")&&ui.includes("['learn','Aprender'")&&ui.includes("['practice','Praticar'")&&ui.includes("['progress','Progresso'"),'four primary learning areas exist');
assert.ok(ui.includes("state.focusContest")&&ui.includes("examDate")&&ui.includes("data-gga6-weight"),'one active target, exam date and subject weighting exist');
assert.ok(ui.includes('syncCloudNow')&&ui.includes('attachCloudSync')&&ui.includes('watchAcademyProgress'),'client cloud sync hooks are connected');
assert.ok(ui.includes("academy()?.show?.(legacyTab.dataset.gga3Tab)"),'legacy resources remain accessible from Progress');
assert.ok(ui.includes('data-gga5-report')&&ui.includes('reportQuestionIssue?.(q,reason)'),'lesson practice can report a question issue');

assert.ok(firebase.includes('loadAcademyProgress')&&firebase.includes('saveAcademyProgress')&&firebase.includes('watchAcademyProgress'),'Firebase progress APIs exist');
assert.ok(firebase.includes('academyProgress/'),'Firebase uses per-user Academy path');
assert.ok(rules.rules.academyProgress.$uid['.read'].includes('auth.uid === $uid'),'Firebase reads are restricted to owner UID');
assert.ok(rules.rules.academyProgress.$uid['.write'].includes('auth.uid === $uid'),'Firebase writes are restricted to owner UID');
assert.ok(html.indexOf('/academy-v3.js?v=45.0.0')<html.indexOf('/academy-v5-content.js'),'core loads before bundled content');
assert.ok(html.indexOf('/academy-v5-content.js')<html.indexOf('/academy-v6-focus-content.js')&&html.indexOf('/academy-v6-focus-content.js')<html.indexOf('/academy-v5-ui.js'),'content packs load before Academy UI');
assert.ok(html.includes('/academy-v6.css?v=6.0.0')&&html.includes('/academy-v5-ui.js?v=6.0.0'),'V6 assets are cache-busted');
assert.ok(css.includes('#gga6Nav')&&css.includes('@media(max-width:760px)'),'mobile four-area navigation styles exist');
assert.ok(pkg.version==='45.0.0'&&pkg.scripts.test.includes('academy-v6-integrated.cjs'),'V6 regression test is part of npm test');
console.log('Academia V6 integrated-study checks passed.');
