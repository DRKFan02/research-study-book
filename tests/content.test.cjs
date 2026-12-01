// Structural checks for the public textbook; browser interaction is checked separately.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const folder = path.join(__dirname, "../website");
const window = {};
for (const name of ["curriculum.js", "lessons.js"]) {
  vm.runInNewContext(fs.readFileSync(path.join(folder, name), "utf8"), { window });
}
const curriculum = window.CURRICULUM;
const lessons = window.LESSONS;
const chapterIds = new Set(curriculum.chapters.map(item => item.id));
const lessonIds = new Set(lessons.map(item => item.id));
const weekIds = new Set(curriculum.weeks.map(item => item.id));
const glossaryIds = new Set(curriculum.glossary.map(item => item.id));

function uniqueIds(items, name) {
  const ids = new Set();
  for (const item of items) {
    assert.ok(!ids.has(item.id), "Duplicate " + name + " ID: " + item.id);
    assert.match(String(item.id), /^[a-zA-Z0-9][a-zA-Z0-9._:-]*$/);
    ids.add(item.id);
  }
}

function lessonHtml(lesson) {
  let html = "";
  for (const section of lesson.sections) html += section.html + "\n";
  for (const exercise of lesson.exercises) html += exercise.prompt + exercise.hint + exercise.solution + "\n";
  return html;
}

test("the full curriculum is navigable by stable, unique IDs", () => {
  const expected = ["ch1", "ch2", "ch3", "ch4", "de", "ch5", "ch6", "ch7", "ch7a", "ch7b", "ch8", "ch9", "ch10", "ch11", "ch12", "ch13"];
  assert.deepEqual(Array.from(chapterIds), expected);
  uniqueIds(curriculum.parts, "part");
  uniqueIds(curriculum.chapters, "chapter");
  uniqueIds(curriculum.weeks, "week");
  uniqueIds(curriculum.glossary, "glossary");
  uniqueIds(lessons, "lesson");
  const included = [];
  for (const part of curriculum.parts) {
    for (const id of part.chapters) {
      assert.ok(chapterIds.has(id), "Unknown chapter in part " + part.id);
      const chapter = curriculum.chapters.find(item => item.id === id);
      assert.equal(chapter.part, part.id);
      included.push(id);
    }
  }
  assert.equal(included.length, expected.length);
  assert.equal(new Set(included).size, expected.length);
  for (const chapter of curriculum.chapters) {
    assert.ok(chapter.sections.length > 0, chapter.id + " needs an outline");
    uniqueIds(chapter.sections, chapter.id + " section");
    assert.ok(chapter.summary && chapter.hours[0] > 0 && chapter.hours[1] >= chapter.hours[0]);
    for (const id of chapter.prerequisites) assert.ok(chapterIds.has(id), "Unknown prerequisite " + id);
    for (const section of chapter.sections) {
      assert.ok(section.title && section.objectives.length > 0, chapter.id + "/" + section.id);
    }
    assert.ok(chapter.resources.length > 0, chapter.id + " needs relevant reading");
    for (const resource of chapter.resources) {
      for (const field of ["title", "section", "url", "focus", "skip", "verified"]) {
        assert.ok(resource[field], chapter.id + " missing resource " + field);
      }
      assert.ok(resource.minutes > 0 && typeof resource.required === "boolean");
      assert.equal(new URL(resource.url).protocol, "https:");
    }
  }
});

test("weeks and glossary references resolve without locking planned topics", () => {
  for (const week of curriculum.weeks) {
    assert.ok(chapterIds.has(week.chapter), "Unknown week chapter: " + week.id);
    assert.ok(week.hours > 0 && week.title && week.summary);
    const chapter = curriculum.chapters.find(item => item.id === week.chapter);
    for (const id of week.lessonIds) assert.ok(lessonIds.has(id), "Unknown lesson in week " + week.id + ": " + id);
    for (const id of week.sectionIds || []) {
      assert.ok(chapter.sections.some(item => item.id === id), "Unknown planned section in week " + week.id);
    }
    if (week.id !== 1) {
      assert.equal(week.lessonIds.length, 0, "Future content must not appear as a completed detailed lesson");
      assert.ok(week.sectionIds.length > 0, "Planned week needs a real outline");
    }
  }
  for (const item of curriculum.glossary) {
    assert.ok(item.term && item.definition);
    if (item.chapter) assert.ok(chapterIds.has(item.chapter));
    if (item.lesson) assert.ok(lessonIds.has(item.lesson));
  }
});

test("Week 1 contains six complete installments and 15 estimated study hours", () => {
  const expected = ["mean-variance-start", "python-r-data", "median-plots", "variance-sd", "transformations", "paired-analysis"];
  const week = curriculum.weeks.find(item => item.id === 1);
  assert.deepEqual(Array.from(week.lessonIds), expected);
  let minutes = 0;
  for (const lesson of lessons) {
    assert.equal(lesson.week, 1);
    assert.equal(lesson.chapter, "ch1");
    assert.ok(lesson.title && lesson.summary && lesson.objectives.length && lesson.topics.length);
    assert.ok(lesson.minutes > 0);
    minutes += lesson.minutes;
    uniqueIds(lesson.sections, lesson.id + " section");
    uniqueIds(lesson.exercises, lesson.id + " exercise");
    for (const id of lesson.prerequisites) assert.ok(lessonIds.has(id), "Unknown prerequisite: " + id);
    const html = lessonHtml(lesson);
    assert.match(html, /class="language-python"/);
    assert.match(html, /class="language-r"/);
    assert.match(html, /Required/i, lesson.id + " needs an assigned reading");
    assert.match(html, /readiness|ready to|checkpoint/i, lesson.id + " needs a readiness check");
    for (const exercise of lesson.exercises) {
      assert.ok(exercise.prompt && exercise.hint && exercise.solution, "Separate exercise, hint, solution required");
      assert.equal(exercise.completed, undefined, "Do not invent exercise completion");
      if (exercise.numeric) {
        assert.ok(Number.isFinite(exercise.numeric.answer));
        assert.ok(exercise.numeric.tolerance > 0 && exercise.numeric.format);
      }
    }
  }
  assert.equal(minutes, 900);
  assert.equal(minutes, week.hours * 60);
});

test("every authored internal lesson/section link and download resolves", () => {
  let checked = 0;
  for (const lesson of lessons) {
    for (const match of lessonHtml(lesson).matchAll(/href=["']([^"']+)["']/g)) {
      const href = match[1];
      if (href.startsWith("https://")) continue;
      if (href.startsWith("downloads/")) {
        assert.ok(fs.existsSync(path.join(folder, href)), "Missing download: " + href);
      } else if (href.startsWith("#/")) {
        const [kind, id, section] = href.slice(2).split("/");
        if (kind === "lesson") {
          assert.ok(lessonIds.has(id), "Unknown lesson link: " + href);
          if (section) assert.ok(lessons.find(item => item.id === id).sections.some(item => item.id === section), href);
        } else if (kind === "chapter") {
          assert.ok(chapterIds.has(id), href);
          if (section) assert.ok(curriculum.chapters.find(item => item.id === id).sections.some(item => item.id === section), href);
        } else if (kind === "week") {
          assert.ok(weekIds.has(Number(id)), href);
        } else if (kind === "glossary") {
          if (id) assert.ok(glossaryIds.has(id), href);
        } else {
          assert.ok(["roadmap", "notebook", "about"].includes(kind), "Unknown route: " + href);
        }
      } else {
        assert.fail("Unexpected authored URL: " + href);
      }
      checked += 1;
    }
  }
  assert.ok(checked > 20, "Expected review, next-lesson, and download navigation");
});

test("core entry assets are local and code blocks have matched markup", () => {
  const index = fs.readFileSync(path.join(folder, "index.html"), "utf8");
  for (const match of index.matchAll(/<(?:script|link|img)\b[^>]*(?:src|href)=["']([^"']+)["']/g)) {
    assert.ok(!/^(?:https?:)?\/\//.test(match[1]), "Core asset uses a network dependency: " + match[1]);
    assert.ok(fs.existsSync(path.join(folder, match[1])), "Missing entry asset: " + match[1]);
  }
  const styles = fs.readFileSync(path.join(folder, "styles.css"), "utf8");
  assert.doesNotMatch(styles, /@import|url\(["']?https?:/i, "Styles must not require a remote font or import");
  for (const lesson of lessons) {
    const html = lessonHtml(lesson);
    assert.equal((html.match(/<pre>/g) || []).length, (html.match(/<\/pre>/g) || []).length, lesson.id);
    assert.equal((html.match(/<code\b/g) || []).length, (html.match(/<\/code>/g) || []).length, lesson.id);
    assert.doesNotMatch(html, /<script\b|<iframe\b|\son\w+=/i, "Lesson prose must not contain runtime code");
  }
});

test("worked calculations, numerical checks, and saved data agree", () => {
  function summaries(values) {
    let total = 0;
    for (const value of values) total += value;
    const mean = total / values.length;
    let squares = 0;
    for (const value of values) squares += (value - mean) ** 2;
    const variance = squares / (values.length - 1);
    return { mean, squares, variance, sd: Math.sqrt(variance) };
  }
  const data = fs.readFileSync(path.join(folder, "downloads/response_times.csv"), "utf8").trim().split(/\r?\n/);
  assert.equal(data[0], "person,time_seconds");
  const values = [];
  for (const row of data.slice(1)) values.push(Number(row.split(",")[1]));
  assert.deepEqual(values, [2, 4, 4, 6, 9]);
  const worked = summaries(values);
  assert.equal(worked.mean, 5);
  assert.equal(worked.squares, 28);
  assert.equal(worked.variance, 7);
  assert.ok(Math.abs(worked.sd - 2.646) < 0.0005);
  const sample = summaries([1, 3, 3, 5]);
  const numeric = lessons.find(item => item.id === "variance-sd").exercises.find(item => item.id === "variance-numeric").numeric;
  assert.ok(Math.abs(numeric.answer - sample.variance) < 1e-12);
  assert.equal(summaries([11, 13, 13, 15]).mean, sample.mean + 10);
  assert.equal(summaries([11, 13, 13, 15]).variance, sample.variance);
  assert.equal(summaries([3, 9, 9, 15]).variance, sample.variance * 9);
  assert.ok(lessonHtml(lessons.find(item => item.id === "transformations")).includes(summaries([3, 9, 9, 15]).sd.toFixed(6)));
  assert.ok(lessonHtml(lessons.find(item => item.id === "median-plots")).includes(String(summaries([2, 4, 4, 6, 90]).mean)));
  const python = fs.readFileSync(path.join(folder, "downloads/week1_analysis.py"), "utf8");
  const r = fs.readFileSync(path.join(folder, "downloads/week1_analysis.R"), "utf8");
  assert.match(python, /np\.var\(times, ddof=1\)/);
  assert.match(python, /np\.std\(times, ddof=1\)/);
  assert.match(r, /variance <- var\(times\)/);
  assert.match(r, /sd_time <- sd\(times\)/);
});
