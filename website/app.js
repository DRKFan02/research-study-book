/* The book is plain local JavaScript: no network requests or execution of Python/R. */
'use strict';

const book = window.CURRICULUM;
const lessons = window.LESSONS;
const main = document.getElementById('main');
const statuses = {'not-started':'Not started','in-progress':'In progress',completed:'Completed by learner',ready:'Ready for review',reviewed:'Reviewed'};
const levels = {'not-assessed':'Not yet assessed','with-help':'Learning with help',independent:'Demonstrated independently','needs-review':'Needs review'};
let state = Progress.load();
let currentLesson = null;
let pendingImport = '';
let scrollTimer;
let noticeTimer;
let rendering = false;
let firstRender = true;
let renderedHash = '';
const readingPositions = new Map();

function escapeHtml(value) {
  return String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
}
function chapterById(id) { return book.chapters.find(chapter => chapter.id === id); }
function lessonById(id) { return lessons.find(lesson => lesson.id === id); }
function linkLesson(id) { return '#/lesson/' + encodeURIComponent(id); }
function linkChapter(id) { return '#/chapter/' + encodeURIComponent(id); }
function chapterName(id) { return chapterById(id)?.title || id; }
function topicName(id) {
  const entry = book.glossary.find(item => item.id === id);
  return entry?.term || id.replaceAll('-', ' ');
}
function list(items) { return '<ul>' + items.map(item => '<li>' + escapeHtml(item) + '</li>').join('') + '</ul>'; }
function badge(available) { return '<span class="badge ' + (available ? 'available">Available' : 'planned">Planned') + '</span>'; }
function crumb(items) {
  return '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="#/roadmap">The book</a>' + items.map(item => ' <span aria-hidden="true">/</span> ' + (item.url ? '<a href="' + item.url + '">' + escapeHtml(item.title) + '</a>' : '<span>' + escapeHtml(item.title) + '</span>')).join('') + '</nav>';
}
function notify(message) {
  document.getElementById('notice').textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { document.getElementById('notice').textContent = ''; }, 5000);
}
function storageNotice() {
  document.getElementById('storage-message').textContent = Progress.storageAvailable && !Progress.protectedData ? '' : Progress.message;
}
function saveProgress() {
  const saved = Progress.save();
  storageNotice();
  for (const label of document.querySelectorAll('.save-state')) label.textContent = saved ? 'Saved in this browser.' : Progress.message;
  if (!saved) document.getElementById('storage-message').textContent = Progress.message;
  return saved;
}
function recommendation() {
  const active = book.weeks.find(week => week.id === state.activeWeek) || book.weeks[0];
  const available = lessons.filter(lesson => lesson.week === active.id);
  for (const lesson of available) {
    const record = state.lessons[lesson.id];
    if (!record || !['completed','ready','reviewed'].includes(record.status)) return lesson;
  }
  return available[available.length - 1];
}
function continueLink() {
  const position = state.position;
  let href = linkLesson(position.lesson);
  if (!lessonById(position.lesson)) href = '#/week/' + state.activeWeek;
  document.getElementById('continue-link').href = href;
}
function sidebar(chapterId, lessonId) {
  document.getElementById('contents').innerHTML = book.parts.map(part => '<p class="part-name">' + escapeHtml(part.title) + '</p>' + part.chapters.map(id => {
    const chapter = chapterById(id);
    const available = lessons.filter(lesson => lesson.chapter === id);
    return '<details' + (chapterId === id ? ' open' : '') + '><summary>' + escapeHtml(chapter.title) + '</summary><a class="chapter-link" href="' + linkChapter(id) + '">Chapter overview & sections</a>' + available.map(lesson => '<a class="lesson-link" ' + (lessonId === lesson.id ? 'aria-current="page" ' : '') + 'href="' + linkLesson(lesson.id) + '">' + escapeHtml(lesson.title) + '</a>').join('') + '</details>';
  }).join('')).join('');
  continueLink();
}
function lessonRows(items) {
  return '<ol class="lesson-list">' + items.map((lesson, index) => {
    const record = state.lessons[lesson.id];
    return '<li class="lesson-row"><span class="lesson-number">' + String(index + 1).padStart(2,'0') + '</span><div><h3><a href="' + linkLesson(lesson.id) + '">' + escapeHtml(lesson.title) + '</a></h3><p>' + escapeHtml(lesson.summary) + '</p><span class="small">' + lesson.minutes + ' min, including practice · ' + statuses[record?.status || 'not-started'] + '</span></div></li>';
  }).join('') + '</ol>';
}
function weekPage(id) {
  const week = book.weeks.find(item => item.id === Number(id));
  if (!week) return missingPage();
  const available = lessons.filter(lesson => lesson.week === week.id);
  const chapter = chapterById(week.chapter);
  const recommended = recommendation();
  sidebar(week.chapter);
  document.getElementById('week-select').value = String(week.id);
  const active = week.id === state.activeWeek;
  let html = crumb([{title:'Week ' + week.id}]) + '<p class="eyebrow">' + (active ? 'Your active study week' : 'Browse at your own pace') + '</p><h1>' + (week.id === 1 ? 'Begin with the data.' : escapeHtml(week.title)) + '</h1><p class="lead">' + (week.id === 1 ? 'Rebuild the ideas behind the numbers. Start with five response times, learn to read the notation, and work through the same analysis in Python and R.' : escapeHtml(week.summary)) + '</p><div class="meta-row">' + badge(available.length > 0) + '<span>Week ' + week.id + '</span><span>' + (week.hours || 15) + '-hour planning target</span><span>No calendar deadline</span></div>';
  if (active && recommended) html += '<div class="recommended"><p class="eyebrow">Recommended next step</p><h2>' + escapeHtml(recommended.title) + '</h2><p>Read slowly, pause for the worked examples, and keep your questions. Opening a lesson does not change your understanding record.</p><a class="button primary" href="' + linkLesson(recommended.id) + '">' + (state.lessons[recommended.id]?.status === 'not-started' || !state.lessons[recommended.id] ? 'Begin this lesson' : 'Return to this lesson') + '</a></div>';
  if (available.length) {
    html += '<div class="week-layout"><section><h2>This week’s reading</h2>' + lessonRows(available) + '</section><aside class="margin-note"><h3>A steady rhythm</h3><p>Predict first. Work by hand. Check with code. Explain the result in ordinary language.</p><p>The 15 hours include reading, exercises, breaks to think, and review. Take longer when useful.</p><h3>When you’re ready</h3><p>Use <a href="#/notebook">My notebook</a> to copy a study update. Paste it into the chat with your work for feedback.</p><p>Week 2 is prepared after review. Nothing advances automatically.</p><a href="#/roadmap">Explore the whole roadmap</a></aside></div>';
  } else {
    html += '<div class="callout"><strong>This installment is planned.</strong><p>Detailed teaching, exercises, and a specific weekly workload will be prepared after reviewing the preceding work. You can explore the outline now.</p></div><h2>Learning direction</h2><p>' + escapeHtml(week.summary) + '</p><p><a class="button" href="' + linkChapter(chapter.id) + '">Open chapter objectives and resources</a></p>' + (week.sectionIds ? '<ul>' + week.sectionIds.map(sectionId => { const section = chapter.sections.find(item => item.id === sectionId); return section ? '<li><a href="' + linkChapter(chapter.id) + '/' + sectionId + '">' + escapeHtml(section.title) + '</a></li>' : ''; }).join('') + '</ul>' : '') + '<h2>Prerequisites</h2>' + prerequisites(chapter.prerequisites, 'chapter');
  }
  setMain(html, 'Week ' + week.id);
}
function prerequisites(ids, type) {
  if (!ids.length) return '<p>No prerequisite gate. We rebuild the needed notation inside the lesson.</p>';
  return '<ul>' + ids.map(id => '<li><a href="' + (type === 'chapter' ? linkChapter(id) : linkLesson(id)) + '">' + escapeHtml(type === 'chapter' ? chapterName(id) : lessonById(id)?.title || id) + '</a></li>').join('') + '</ul>';
}
function resources(items) {
  return '<p class="small">External assignments need internet access. Source chapter numbers belong to the named book, not to this course.</p><ul class="resources">' + items.map(item => '<li><a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(item.title) + ' — ' + escapeHtml(item.section) + '</a><p><strong>' + (item.required ? 'Required' : 'Optional preview') + '</strong> · ' + item.minutes + ' min study allowance</p><p>Focus: ' + escapeHtml(item.focus) + '</p><p>Defer: ' + escapeHtml(item.skip) + '</p></li>').join('') + '</ul>';
}
function chapterPage(id, sectionId) {
  const chapter = chapterById(id);
  if (!chapter) return missingPage();
  sidebar(id);
  const available = lessons.filter(lesson => lesson.chapter === id);
  let html = crumb([{title:chapter.title}]) + '<p class="eyebrow">' + escapeHtml(book.parts.find(part => part.id === chapter.part)?.title || 'Course chapter') + '</p><h1>' + escapeHtml(chapter.title) + '</h1><p class="lead">' + escapeHtml(chapter.summary) + '</p><div class="meta-row">' + badge(available.length > 0) + (available.length ? '<span>Week 1 available; remaining sections planned</span>' : '<span>Detailed lessons are not written yet</span>') + '<span>' + chapter.hours.join('–') + ' estimated hours</span></div><h2>Prerequisites to revisit</h2>' + prerequisites(chapter.prerequisites, 'chapter');
  if (available.length) html += '<h2>Available lessons</h2>' + lessonRows(available);
  html += '<h2>Chapter sections</h2><p>These outlines describe the full chapter. Future lessons will add definitions, worked examples, paired code, and practice after review.</p><nav aria-label="Chapter sections">' + listLinks(chapter.sections, linkChapter(id)) + '</nav>';
  for (const section of chapter.sections) html += '<section class="chapter-section" id="' + section.id + '"><h2><a href="' + linkChapter(id) + '/' + section.id + '">' + escapeHtml(section.title) + '</a></h2>' + badge(false) + list(section.objectives) + '<p class="small">Prerequisites: the chapter links above. Use the chapter readings below as optional orientation; detailed assignments will be selected when this section is prepared.</p></section>';
  html += '<section id="resources"><h2>Chapter resources</h2>' + resources(chapter.resources) + '</section><section><h2>Research questions to carry forward</h2><ul><li>What question does this method answer, and what quantity do we want to estimate?</li><li>What assumptions does it need, and how can we investigate them?</li><li>What could make the result misleading?</li><li>What can we responsibly conclude from the design and data?</li></ul></section>';
  setMain(html, chapter.title);
  scrollToSection(sectionId);
}
function listLinks(items, prefix) { return '<ul>' + items.map(item => '<li><a href="' + prefix + '/' + item.id + '">' + escapeHtml(item.title) + '</a></li>').join('') + '</ul>'; }
function roadmapPage() {
  sidebar();
  let html = crumb([{title:'Roadmap'}]) + '<p class="eyebrow">The full route</p><h1>From first principles<br>to research judgment.</h1><p class="lead">Statistics, mathematics, research methods, and machine learning belong in the same conversation. Explore any chapter; study one manageable installment at a time.</p><div class="meta-row"><span>800–1,180 estimated hours</span><span>About 53–79 study weeks at 15 hours</span></div><p class="small">These are planning ranges, including practice and review. The optional differential-equations refresher adds 15–25 hours. The provisional week selector can be revised as understanding develops.</p><p><a class="button primary" href="#/week/' + state.activeWeek + '">Return to active week</a></p>';
  for (const part of book.parts) {
    html += '<h2>' + escapeHtml(part.title) + '</h2>';
    for (const id of part.chapters) {
      const chapter = chapterById(id);
      html += '<article class="chapter-card"><h3><a href="' + linkChapter(id) + '">' + escapeHtml(chapter.title) + '</a></h3><p>' + escapeHtml(chapter.summary) + '</p><div class="meta-row">' + badge(id === 'ch1') + '<span>' + chapter.hours.join('–') + ' hours' + (id === 'de' ? ' · optional' : '') + '</span><span>' + chapter.sections.length + ' sections</span></div><details><summary>Browse section outlines</summary>' + listLinks(chapter.sections, linkChapter(id)) + '</details></article>';
    }
  }
  setMain(html, 'Curriculum roadmap');
}
function exerciseHtml(exercise, record, index) {
  const id = escapeHtml(exercise.id);
  let html = '<article class="exercise" id="exercise-' + id + '"><h3>Exercise ' + (index + 1) + '</h3><div>' + exercise.prompt + '</div><label class="check"><input type="checkbox" data-attempt="' + id + '"' + (record.attempts[id] ? ' checked' : '') + '> I attempted this exercise</label><label for="answer-' + id + '">My answer, code, or answer-file reference</label><textarea id="answer-' + id + '" data-answer="' + id + '" placeholder="Write your reasoning here. Keep a backup of any files you reference.">' + escapeHtml(record.answers[id] || '') + '</textarea><details><summary>Reveal a hint</summary><div>' + exercise.hint + '</div></details>';
  if (exercise.numeric) html += '<div class="numeric-check"><label for="check-' + id + '">' + escapeHtml(exercise.numeric.format) + '</label><div class="search-row"><input id="check-' + id + '" inputmode="decimal" aria-describedby="result-' + id + '"><button data-check="' + id + '">Check number</button></div><p id="result-' + id + '" role="status" class="small">Tolerance: ±' + exercise.numeric.tolerance + '. A numerical match does not assess your explanation.</p></div>';
  return html + '</article>';
}
function options(values, selected) { return Object.entries(values).map(([value,label]) => '<option value="' + value + '"' + (value === String(selected) ? ' selected' : '') + '>' + escapeHtml(label) + '</option>').join(''); }
function field(id, title, value, type = 'textarea') {
  return '<div class="field"><label for="field-' + id + '">' + title + '</label>' + (type === 'textarea' ? '<textarea id="field-' + id + '" data-field="' + id + '">' + escapeHtml(value) + '</textarea>' : '<input id="field-' + id + '" data-field="' + id + '" type="number" min="0" max="1000000" step="1" value="' + escapeHtml(value || '') + '">') + '</div>';
}
function progressPanel(lesson, record) {
  let html = '<section class="progress-panel" id="my-work"><h2>My learning record</h2><p class="small">Private to this browser. Completion, review, and understanding are separate. Nothing here is sent to the chat.</p><label class="check"><input type="checkbox" data-field="readingComplete"' + (record.readingComplete ? ' checked' : '') + '> I have finished reading this lesson</label><div class="form-grid"><div class="field"><label for="work-status">Work status</label><select id="work-status" data-field="status">' + options(statuses, record.status) + '</select></div><div class="field"><label for="confidence">Self-rated confidence</label><select id="confidence" data-field="confidence">' + options({'':'Not entered','1':'1 · Need another explanation','2':'2 · Can follow with help','3':'3 · Can attempt independently','4':'4 · Can explain my reasoning'},record.confidence) + '</select></div></div>' + field('minutes','Study time so far for this lesson (total minutes)',record.minutes,'number') + '<p class="small">Enter a total, not an additional timer entry. Empty means time not reported.</p>' + field('notes','Notes',record.notes) + field('questions','What confused me or needs another explanation?',record.questions) + '<label class="check"><input type="checkbox" data-field="reviewRequested"' + (record.reviewRequested ? ' checked' : '') + '> I would like feedback or targeted review</label>' + field('nextStep','What feedback or next step am I requesting?',record.nextStep) + '<details><summary>Record feedback and topic understanding after review</summary><p class="small">Enter feedback from the work actually reviewed in chat. A self-rating or a completion checkbox is not evidence of independent understanding.</p>' + field('feedback','Feedback received after review',record.feedback);
  for (const id of lesson.topics) {
    const topic = state.topics[id] || {understanding:'not-assessed',evidence:''};
    html += '<div class="understanding-row"><label for="topic-' + id + '">' + escapeHtml(topicName(id)) + '</label><select id="topic-' + id + '" data-topic="' + id + '">' + options(levels,topic.understanding) + '</select><label for="evidence-' + id + '">Reviewed evidence or review need</label><textarea id="evidence-' + id + '" data-evidence="' + id + '">' + escapeHtml(topic.evidence) + '</textarea></div>';
  }
  return html + '</details><p class="save-state">Changes save in this browser when storage is available.</p><div class="button-row"><button class="primary" id="save-record">Save record</button><a class="button" href="#/notebook">Prepare study update & backup</a></div></section>';
}
function emptyRecord() { return {status:'not-started',readingComplete:false,attempts:{},answers:{},notes:'',questions:'',minutes:0,confidence:'',reviewRequested:false,feedback:'',nextStep:''}; }
function lessonPage(id, sectionId) {
  const lesson = lessonById(id);
  if (!lesson) return missingPage();
  currentLesson = lesson;
  sidebar(lesson.chapter, id);
  document.getElementById('week-select').value = String(lesson.week);
  const record = state.lessons[id] || emptyRecord();
  const index = lessons.indexOf(lesson);
  let html = crumb([{title:chapterName(lesson.chapter),url:linkChapter(lesson.chapter)},{title:'Week ' + lesson.week,url:'#/week/' + lesson.week},{title:'Lesson ' + (index + 1)}]) + '<p class="eyebrow">Week ' + lesson.week + ' · Lesson ' + (index + 1) + ' of ' + lessons.length + '</p><h1>' + escapeHtml(lesson.title) + '</h1><p class="lead">' + escapeHtml(lesson.summary) + '</p><div class="meta-row">' + badge(true) + '<span>' + lesson.minutes + ' min with practice</span><span>' + statuses[record.status] + '</span></div><div class="button-row"><button id="print-lesson">Print lesson</button><a href="#/notebook" class="small">Your private notebook</a></div><hr class="intro-rule"><div class="lesson-layout"><article class="article"><section id="objectives"><h2>What you’ll learn</h2>' + list(lesson.objectives) + '<h3>Before you begin</h3>' + prerequisites(lesson.prerequisites,'lesson') + '</section>';
  for (const section of lesson.sections) html += '<section id="' + section.id + '"><h2>' + escapeHtml(section.title) + '<a class="section-link" aria-label="Link to ' + escapeHtml(section.title) + '" href="' + linkLesson(id) + '/' + section.id + '">§</a></h2>' + section.html + '</section>';
  html += '<section id="exercises"><h2>Your turn</h2><p>Attempt the exercises before opening the separate solutions. Save your reasoning even when you are unsure.</p>' + lesson.exercises.map((exercise,index) => exerciseHtml(exercise,record,index)).join('') + '</section><section id="solutions"><h2>Solutions & explanations</h2><p class="small">Use these after an attempt. Reading a solution is not an independent demonstration.</p>' + lesson.exercises.map((exercise,index) => '<details class="solution"><summary>Solution to exercise ' + (index + 1) + '</summary><div>' + exercise.solution + '</div></details>').join('') + '</section>' + progressPanel(lesson,record) + '<nav class="next-prev" aria-label="Lesson sequence">' + (index > 0 ? '<a href="' + linkLesson(lessons[index-1].id) + '"><span>Previous lesson</span>' + escapeHtml(lessons[index-1].title) + '</a>' : '<a href="#/week/1"><span>Week overview</span>Return to Week 1</a>') + (index < lessons.length-1 ? '<a href="' + linkLesson(lessons[index+1].id) + '"><span>Next lesson</span>' + escapeHtml(lessons[index+1].title) + '</a>' : '<a href="#/notebook"><span>Next step</span>Prepare your work for review</a>') + '</nav></article><nav class="on-page" aria-label="On this page"><p>On this page</p><a href="' + linkLesson(id) + '/objectives">Learning objectives</a>' + lesson.sections.map(section => '<a href="' + linkLesson(id) + '/' + section.id + '">' + escapeHtml(section.title) + '</a>').join('') + '<a href="' + linkLesson(id) + '/exercises">Your turn</a><a href="' + linkLesson(id) + '/solutions">Solutions</a><a href="' + linkLesson(id) + '/my-work">My learning record</a></nav></div>';
  setMain(html, lesson.title);
  bindLesson(lesson);
  const previous = {...state.position};
  const savedScroll = readingPositions.get(id) ?? (previous.lesson === id ? previous.scroll : 0);
  Progress.setPosition({week:lesson.week,chapter:lesson.chapter,lesson:id,section:sectionId || '',scroll:sectionId ? 0 : savedScroll});
  continueLink();
  if (firstRender && previous.lesson === id && previous.section === (sectionId || '')) window.scrollTo(0, previous.scroll);
  else if (sectionId) scrollToSection(sectionId);
  else window.scrollTo(0, savedScroll);
  readingPositions.set(id, window.scrollY);
  Progress.setPosition({week:lesson.week,chapter:lesson.chapter,lesson:id,section:sectionId || '',scroll:Math.round(window.scrollY)});
}
function bindLesson(lesson) {
  main.addEventListener('input', updateLessonField);
  document.getElementById('save-record').onclick = () => notify(saveProgress() ? 'Learning record saved in this browser.' : Progress.message);
  document.getElementById('print-lesson').onclick = () => window.print();
  for (const button of main.querySelectorAll('[data-check]')) button.onclick = () => {
    const exercise = lesson.exercises.find(item => item.id === button.dataset.check);
    const input = document.getElementById('check-' + exercise.id).value.trim();
    const number = Number(input);
    let feedback = 'Enter one finite number using a decimal point. Keep units in your written explanation.';
    if (input !== '' && Number.isFinite(number)) feedback = Math.abs(number - exercise.numeric.answer) <= exercise.numeric.tolerance ? 'This number agrees within the stated tolerance. Now explain the units, steps, and research meaning in your answer.' : 'This is outside the stated tolerance. Revisit the worked example, check the denominator and units, and use the hint if helpful.';
    document.getElementById('result-' + exercise.id).textContent = feedback;
  };
}
function updateLessonField(event) {
  if (!currentLesson) return;
  const input = event.target;
  const id = currentLesson.id;
  if (input.dataset.field) {
    const record = Progress.lesson(id);
    const key = input.dataset.field;
    if (key === 'minutes') {
      if (!input.validity.valid) return;
      record[key] = input.value === '' ? 0 : Number(input.value);
    } else record[key] = input.type === 'checkbox' ? input.checked : input.value;
  } else if (input.dataset.answer) Progress.lesson(id).answers[input.dataset.answer] = input.value;
  else if (input.dataset.attempt) Progress.lesson(id).attempts[input.dataset.attempt] = input.checked;
  else if (input.dataset.topic) {
    const topic = Progress.topic(input.dataset.topic);
    if (input.value === 'independent' && !topic.evidence.trim()) {
      input.value = topic.understanding;
      notify('Add evidence from reviewed work before recording independent understanding.');
      return;
    }
    topic.understanding = input.value;
  } else if (input.dataset.evidence) Progress.topic(input.dataset.evidence).evidence = input.value;
  else return;
  saveProgress();
}
function glossaryPage(id) {
  sidebar();
  let html = crumb([{title:'Glossary'}]) + '<p class="eyebrow">Words, in context</p><h1>A place to look things up.</h1><p class="lead">Return here whenever a term feels unfamiliar. Short definitions are a starting point; the lessons develop them with examples.</p><dl>';
  for (const item of book.glossary) html += '<div class="glossary-item"><dt id="' + item.id + '">' + escapeHtml(item.term) + '</dt><dd>' + escapeHtml(item.definition) + (item.lesson ? ' <a href="' + linkLesson(item.lesson) + '">Read the lesson</a>' : item.chapter ? ' <a href="' + linkChapter(item.chapter) + '">Explore the chapter</a>' : '') + '</dd></div>';
  setMain(html + '</dl>', 'Glossary');
  scrollToSection(id);
}
function plainText(html) { const node = document.createElement('div'); node.innerHTML = html; return node.textContent || ''; }
function searchPage(query) {
  sidebar();
  const words = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  document.getElementById('search').value = query;
  const entries = [];
  for (const lesson of lessons) {
    entries.push({title:lesson.title,kind:'Available lesson',url:linkLesson(lesson.id),text:lesson.summary + ' ' + lesson.objectives.join(' ')});
    for (const section of lesson.sections) entries.push({title:lesson.title + ' · ' + section.title,kind:'Lesson section',url:linkLesson(lesson.id) + '/' + section.id,text:plainText(section.html)});
    for (const exercise of lesson.exercises) entries.push({title:lesson.title + ' · Exercise',kind:'Practice',url:linkLesson(lesson.id) + '/exercise-' + exercise.id,text:plainText(exercise.prompt)});
  }
  for (const chapter of book.chapters) {
    entries.push({title:chapter.title,kind:'Chapter outline',url:linkChapter(chapter.id),text:chapter.summary});
    for (const section of chapter.sections) entries.push({title:section.title,kind:'Planned section · ' + chapter.title,url:linkChapter(chapter.id) + '/' + section.id,text:section.objectives.join(' ')});
  }
  for (const item of book.glossary) entries.push({title:item.term,kind:'Glossary',url:'#/glossary/' + item.id,text:item.definition});
  const results = words.length ? entries.filter(item => words.every(word => (item.title + ' ' + item.text).toLocaleLowerCase().includes(word))) : [];
  let html = crumb([{title:'Search'}]) + '<h1>Search the book</h1><p>' + (words.length ? results.length + ' results for “' + escapeHtml(query) + '”.' : 'Enter a topic or term in the book search.') + '</p>';
  for (const item of results) html += '<article class="search-result"><p class="eyebrow">' + escapeHtml(item.kind) + '</p><h2><a href="' + item.url + '">' + escapeHtml(item.title) + '</a></h2><p>' + escapeHtml(item.text.trim().replace(/\s+/g,' ').slice(0,210)) + '…</p></article>';
  if (words.length && !results.length) html += '<p>Try a shorter term such as “variance”, “missing”, or “mixed models”. Private notes and answers are not included in book search.</p>';
  setMain(html,'Search');
}
function notebookPage() {
  sidebar();
  let html = crumb([{title:'My notebook'}]) + '<p class="eyebrow">Your learning, your pace</p><h1>Bring your thinking<br>back to the conversation.</h1><p class="lead">Keep notes while you read. When you’re ready, copy a study update and paste it into the chat with your code or files. The assistant cannot see this browser record automatically.</p><div class="callout"><strong>Save a backup regularly.</strong><p>Progress stays in this browser’s local storage. It does not synchronize across devices, browsers, local files, or the hosted site. Clearing browser data can remove it. Export and import a JSON backup to transfer your record.</p></div><div class="form-grid"><div class="field"><label for="active-week">Active study week (change after review)</label><select id="active-week">' + book.weeks.map(week => '<option value="' + week.id + '"' + (week.id === state.activeWeek ? ' selected' : '') + '>Week ' + week.id + ' · ' + escapeHtml(week.title) + '</option>').join('') + '</select></div><div class="field"><p class="small">Browsing another week does not change your active week. There are no automatic promotions, reminders, or messages.</p></div></div><h2>Lesson records</h2><div class="table-scroll"><table><thead><tr><th>Lesson</th><th>Reading</th><th>Work status</th><th>Minutes reported</th></tr></thead><tbody>';
  for (const lesson of lessons) {
    const record = state.lessons[lesson.id];
    html += '<tr><td><a href="' + linkLesson(lesson.id) + '/my-work">' + escapeHtml(lesson.title) + '</a></td><td>' + (record?.readingComplete ? 'Reported complete' : 'Not reported complete') + '</td><td>' + statuses[record?.status || 'not-started'] + '</td><td>' + (record?.minutes || 'Not reported') + '</td></tr>';
  }
  html += '</tbody></table></div><h2>Topic understanding</h2><p class="small">Not yet assessed is the starting state. Add feedback and evidence in each lesson after reviewing work in chat.</p><div class="table-scroll"><table><thead><tr><th>Topic</th><th>Understanding</th><th>Recorded evidence</th></tr></thead><tbody>';
  const topicIds = new Set();
  for (const lesson of lessons) for (const id of lesson.topics) topicIds.add(id);
  for (const id of Object.keys(state.topics)) topicIds.add(id);
  for (const id of topicIds) html += '<tr><td>' + escapeHtml(topicName(id)) + '</td><td>' + levels[state.topics[id]?.understanding || 'not-assessed'] + '</td><td>' + escapeHtml(state.topics[id]?.evidence || 'No evidence recorded') + '</td></tr>';
  html += '</tbody></table></div><h2>Study update for the chat</h2><p>Review this report before sharing. It includes the notes and answers you entered. Any answer-file references are text only; attach those files yourself.</p><label for="study-report">Study report (editable before copying)</label><textarea id="study-report" class="study-report">' + escapeHtml(Progress.report(lessons)) + '</textarea><div class="button-row"><button id="copy-report" class="primary">Copy study update</button><button id="download-report">Download study report</button></div><h2>Progress backups</h2><p>Backups contain private notes, answers, and feedback. Keep them outside the public repository and website folder.</p><div class="button-row"><button id="export-backup" class="primary">Export JSON backup</button><label class="button" for="import-file">Choose backup to import</label><input id="import-file" type="file" accept="application/json,.json" hidden></div><p id="import-status" role="status" class="small"></p><details><summary>Reset this browser’s learning record</summary><p>This clears the current browser record only. Export a backup first if you want to keep it.</p><button id="reset-progress" class="danger">Reset progress…</button></details>';
  setMain(html,'My notebook');
  const pasteBackup = document.createElement('details');
  pasteBackup.innerHTML = '<summary>Or paste a JSON backup</summary><p>Open your exported JSON file in a text editor, copy its contents, and paste them here. Previewing does not change your record.</p><label for="backup-text">Backup JSON</label><textarea id="backup-text" spellcheck="false"></textarea><button id="preview-backup-text">Preview pasted backup</button>';
  document.getElementById('import-status').before(pasteBackup);
  document.getElementById('preview-backup-text').onclick = () => {
    try { showImportPreview(document.getElementById('backup-text').value); }
    catch (error) { document.getElementById('import-status').textContent = 'Not imported: ' + error.message; }
  };
  document.getElementById('active-week').onchange = event => {
    state.activeWeek = Number(event.target.value);
    notify(saveProgress() ? 'Active week updated by you. No understanding status changed.' : Progress.message);
  };
  document.getElementById('copy-report').onclick = () => copyText(document.getElementById('study-report').value);
  document.getElementById('download-report').onclick = () => download('study-report-' + dateStamp() + '.txt',document.getElementById('study-report').value,'text/plain');
  document.getElementById('export-backup').onclick = () => {
    try { download('study-progress-' + dateStamp() + '.json',Progress.exportBackup(),'application/json'); }
    catch (error) { notify('Backup could not be exported: ' + error.message); }
  };
  document.getElementById('import-file').onchange = previewImport;
  document.getElementById('reset-progress').onclick = () => {
    if (!confirm('Reset all progress, notes, answers, and feedback in this browser? Export a backup first to keep a copy.')) return;
    Progress.reset(); state = Progress.get(); readingPositions.clear(); notebookPage(); storageNotice(); continueLink(); notify(Progress.storageAvailable ? 'Browser learning record reset.' : Progress.message);
  };
}
function dateStamp() { return new Date().toLocaleDateString('en-CA'); }
function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text],{type}));
  const link = document.createElement('a'); link.href = url; link.download = name; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url),1000);
}
async function previewImport(event) {
  const file = event.target.files[0];
  if (!file) return;
  const status = document.getElementById('import-status');
  try {
    if (file.size > 5 * 1024 * 1024) throw new Error('This backup is too large (5 MB maximum).');
    const text = await file.text();
    showImportPreview(text);
  } catch (error) { pendingImport = ''; status.textContent = 'Not imported: ' + error.message; }
  event.target.value = '';
}
function showImportPreview(text) {
  pendingImport = '';
  const result = Progress.validateImport(text);
  pendingImport = text;
  document.getElementById('import-summary').textContent = 'Valid version 1 backup: ' + result.summary.lessons + ' lesson records, ' + result.summary.topics + ' topic records, and ' + result.summary.answers + ' answers. No changes have been made yet.';
  document.getElementById('import-dialog').showModal();
  document.getElementById('import-status').textContent = 'Backup ready for your review.';
}
function applyImport(mode) {
  if (!pendingImport) return;
  if (mode === 'replace' && !confirm('Replace the entire current learning record with this backup? This cannot be undone without your own backup.')) return;
  try {
    const result = Progress.importBackup(pendingImport,mode);
    pendingImport = ''; state = Progress.get(); readingPositions.clear(); document.getElementById('import-dialog').close(); notebookPage(); continueLink(); storageNotice(); notify(result.saved ? 'Backup imported. Your record is saved in this browser.' : Progress.message);
  } catch (error) { notify('Import failed: ' + error.message); }
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); notify('Copied. Paste it wherever you want to keep or share it.'); }
  catch {
    const area = document.createElement('textarea'); area.value = text; area.style.position = 'fixed'; area.style.left = '-10000px'; document.body.append(area); area.select();
    const copied = document.execCommand('copy'); area.remove(); notify(copied ? 'Copied to clipboard.' : 'Clipboard access is unavailable. Select the text and copy it manually.');
  }
}
function aboutPage() {
  sidebar();
  setMain(crumb([{title:'About this book'}]) + '<p class="eyebrow">A working textbook</p><h1>Learn carefully.<br>Keep the evidence.</h1><p class="lead">This is a static, open educational website with a private browser notebook. Week 1 is ready; the rest of the curriculum is a navigable plan.</p><h2>One week at a time</h2><p>Study the recommended lesson, attempt exercises, and record your questions. Return to the chat when ready and paste your study update. Feedback on your submitted work determines targeted review and the next installment. The site does not send messages or provide an AI tutor.</p><h2>Three different kinds of status</h2><ul><li><strong>Availability:</strong> available lessons versus planned outlines.</li><li><strong>Work:</strong> not started, in progress, completed by learner, ready for review, or reviewed.</li><li><strong>Understanding:</strong> not yet assessed, learning with help, demonstrated independently, or needs review.</li></ul><p>You record work status yourself. Only evidence from reviewed work should change independent understanding. Opening a lesson, revealing an answer, checking a number, or ticking a checkbox does not do that.</p><h2>Local use and privacy</h2><p>Open <code>index.html</code> in the downloaded website folder. Core lessons, styles, navigation, search, diagrams, and formula layout are bundled as local files. External readings need internet access. The hosted site is not an offline cache: save the website files for dependable offline reading.</p><p>Browser storage is specific to its origin or local file location. Export a versioned JSON backup from <a href="#/notebook">My notebook</a> before changing browser, device, location, or clearing browser data. Some browsers restrict storage on local files; the warning banner explains when saving is unavailable. No notes or answers are transmitted by this site.</p><h2>Working with Python and R</h2><p>Displayed code is copyable text. It does not execute in this website. Download the practice files and run them in your Python or R environment. Keep answer files and research data outside the public source directory.</p><h2>A maintained book</h2><p>Lessons use stable IDs, so editing prose or changing order does not reset progress. Future installments will be added after review. Estimated hours are a planning guide and can change.</p><p><a href="https://github.com/DRKFan02/research-study-book" target="_blank" rel="noopener noreferrer">View the website source on GitHub</a></p>', 'How the book works');
}
function missingPage() { sidebar(); setMain('<h1>This page was not found.</h1><p>The link may belong to a different version of the book.</p><p><a href="#/roadmap">Browse the roadmap</a> or <a href="#/week/1">begin Week 1</a>.</p>','Page not found'); }
function setMain(html, title) {
  main.removeEventListener('input',updateLessonField);
  main.innerHTML = html;
  for (const input of main.querySelectorAll('textarea[data-field],textarea[data-answer],textarea[data-evidence]')) input.maxLength = 50000;
  document.title = title + ' · The Research Study Book';
  for (const table of main.querySelectorAll('table')) {
    if (table.parentElement.classList.contains('table-scroll')) continue;
    const wrapper = document.createElement('div'); wrapper.className = 'table-scroll'; wrapper.tabIndex = 0; wrapper.setAttribute('role','region'); wrapper.setAttribute('aria-label','Scrollable data table'); table.before(wrapper); wrapper.append(table);
  }
  for (const wrapper of main.querySelectorAll('.table-scroll')) { wrapper.tabIndex = 0; wrapper.setAttribute('role','region'); wrapper.setAttribute('aria-label','Scrollable data table'); }
  for (const pre of main.querySelectorAll('pre')) {
    const code = pre.querySelector('code');
    if (!code) continue;
    const button = document.createElement('button'); button.className = 'copy-code'; button.textContent = 'Copy code'; button.onclick = () => copyText(code.textContent); pre.append(button);
    const label = document.createElement('span'); label.className = 'code-label'; label.textContent = code.className.replace('language-','') || 'Code'; pre.prepend(label);
  }
  if (!firstRender) main.focus({preventScroll:true});
}
function scrollToSection(id) { if (id) document.getElementById(id)?.scrollIntoView({block:'start'}); }
function rememberPosition() {
  if (!currentLesson || rendering) return;
  readingPositions.set(currentLesson.id,window.scrollY);
  const position = {week:currentLesson.week,chapter:currentLesson.chapter,lesson:currentLesson.id,section:state.position.section || '',scroll:Math.round(window.scrollY)};
  Progress.setPosition(position);
  storageNotice();
}
function render() {
  // Capture the old page before Back/Forward or a selector changes the content.
  if (renderedHash) rememberPosition();
  clearTimeout(scrollTimer);
  rendering = true;
  currentLesson = null;
  document.body.classList.remove('menu-open');
  document.getElementById('menu-button').setAttribute('aria-expanded','false');
  const parts = location.hash.replace(/^#\/?/,'').split('/');
  const route = parts[0] || 'week';
  let id = parts[1];
  let section = parts[2];
  try { id = decodeURIComponent(id || ''); section = decodeURIComponent(section || ''); } catch { missingPage(); rendering = false; return; }
  window.scrollTo(0,0);
  if (route === 'week') weekPage(id || 1);
  else if (route === 'lesson') lessonPage(id,section);
  else if (route === 'chapter') chapterPage(id,section);
  else if (route === 'roadmap') roadmapPage();
  else if (route === 'glossary') glossaryPage(id);
  else if (route === 'search') searchPage(id);
  else if (route === 'notebook') notebookPage();
  else if (route === 'about') aboutPage();
  else missingPage();
  for (const link of document.querySelectorAll('.topbar nav a')) {
    if (link.hash === '#/' + route) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
  }
  storageNotice(); firstRender = false; renderedHash = location.hash;
  requestAnimationFrame(() => { rendering = false; });
}

document.getElementById('week-select').innerHTML = book.weeks.map(week => '<option value="' + week.id + '">Week ' + week.id + ' · ' + escapeHtml(week.title) + (week.id === 1 ? '' : ' (planned)') + '</option>').join('');
document.getElementById('week-select').onchange = event => { location.hash = '#/week/' + event.target.value; };
document.getElementById('search-form').onsubmit = event => { event.preventDefault(); location.hash = '#/search/' + encodeURIComponent(document.getElementById('search').value.trim()); };
document.getElementById('menu-button').onclick = () => {
  const open = document.body.classList.toggle('menu-open');
  document.getElementById('menu-button').setAttribute('aria-expanded',String(open));
};
document.querySelector('.skip-link').onclick = event => { event.preventDefault(); main.focus(); window.scrollTo(0,0); };
document.addEventListener('keydown',event => {
  if (event.key === 'Escape') { document.body.classList.remove('menu-open'); document.getElementById('menu-button').setAttribute('aria-expanded','false'); }
});
document.getElementById('continue-link').onclick = event => {
  const href = event.currentTarget.hash;
  if (location.hash === href) { event.preventDefault(); window.scrollTo(0,state.position.scroll || 0); }
};
document.getElementById('import-merge').onclick = () => applyImport('merge');
document.getElementById('import-replace').onclick = () => applyImport('replace');
document.getElementById('import-cancel').onclick = () => { pendingImport = ''; document.getElementById('import-dialog').close(); };
window.addEventListener('hashchange',render);
window.addEventListener('scroll',() => { if (!rendering) { clearTimeout(scrollTimer); scrollTimer = setTimeout(rememberPosition,180); } },{passive:true});
window.addEventListener('pagehide',rememberPosition);
document.addEventListener('click',event => { const link = event.target.closest('a'); if (link?.getAttribute('href')?.startsWith('#/')) rememberPosition(); },true);
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
render();
