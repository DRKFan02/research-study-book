// Run with: node --test tests/progress.test.cjs
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const source = fs.readFileSync(path.join(__dirname, "../website/progress.js"), "utf8");
const key = "research-study-book.progress.v1";

function browser(options = {}) {
  const records = options.records || new Map();
  const storage = {
    getItem(name) { return records.has(name) ? records.get(name) : null; },
    setItem(name, value) {
      if (options.full) throw new Error("Quota exceeded");
      records.set(name, value);
    },
    removeItem(name) { records.delete(name); }
  };
  const window = {};
  Object.defineProperty(window, "localStorage", {
    get() {
      if (options.blocked) throw new Error("Storage disabled");
      return storage;
    }
  });
  vm.runInNewContext(source, { window, Date, JSON, Object, Array, Number, Error });
  window.Progress.load();
  return { progress: window.Progress, records };
}

test("new readers start unassessed, with no artificial completion", () => {
  const { progress } = browser();
  assert.equal(progress.get().activeWeek, 1);
  assert.equal(progress.get().position.lesson, "mean-variance-start");
  assert.equal(progress.get().updatedAt, null);
  assert.equal(progress.lesson("variance-sd").status, "not-started");
  assert.equal(progress.topic("variance").understanding, "not-assessed");
  progress.setPosition({ week: 20, chapter: "ch6", lesson: "future-inference", section: "", scroll: 64 });
  assert.equal(progress.get().activeWeek, 1);
  assert.equal(progress.lesson("variance-sd").status, "not-started");
  assert.equal(progress.topic("variance").understanding, "not-assessed");
});

test("notes, answers, work status, feedback and reading position survive reload and content reorder", () => {
  const first = browser();
  const lesson = first.progress.lesson("stable-lesson-id");
  lesson.status = "ready";
  lesson.readingComplete = true;
  lesson.answers["exercise-1"] = "Mean 3; saved code: answers/week1.py";
  lesson.attempts["exercise-1"] = true;
  lesson.notes = "Check units.";
  lesson.questions = "Why divide by three?";
  lesson.confidence = "2";
  lesson.minutes = 45;
  lesson.reviewRequested = true;
  lesson.feedback = "Explain the denominator.";
  lesson.nextStep = "Please review my reasoning.";
  first.progress.topic("sample-variance").understanding = "with-help";
  first.progress.topic("sample-variance").evidence = "Needed a worked example.";
  first.progress.get().activeWeek = 2;
  assert.equal(first.progress.setPosition({ week: 1, chapter: "ch1", lesson: "stable-lesson-id", section: "example", scroll: 987 }), true);
  const reloaded = browser({ records: first.records }).progress;
  assert.equal(reloaded.lesson("stable-lesson-id").answers["exercise-1"], lesson.answers["exercise-1"]);
  assert.equal(reloaded.lesson("stable-lesson-id").status, "ready");
  assert.equal(reloaded.lesson("stable-lesson-id").notes, "Check units.");
  assert.equal(reloaded.get().position.scroll, 987);
  assert.equal(reloaded.get().activeWeek, 2);
  assert.equal(reloaded.topic("sample-variance").understanding, "with-help");
  const report = reloaded.report([{ id: "another", title: "Another lesson" }, { id: "stable-lesson-id", title: "Variance" }]);
  for (const text of ["Variance", "exercise-1", "answers/week1.py", "Why divide by three?", "45 minutes", "Confidence: 2", "Explain the denominator.", "Please review my reasoning."]) {
    assert.ok(report.includes(text), text);
  }
});

test("export and explicit replace import round-trip all study records", () => {
  const source = browser().progress;
  source.lesson("unknown-future-id").notes = "Keep this when the lesson is reordered.";
  source.lesson("unknown-future-id").answers["unknown-exercise"] = "My own answer";
  source.get().activeWeek = 7;
  source.topic("unknown-topic").understanding = "needs-review";
  source.save();
  const text = source.exportBackup();
  const target = browser().progress;
  assert.throws(() => target.importBackup(text), /explicitly/);
  const preview = target.validateImport(text);
  assert.equal(preview.summary.answers, 1);
  assert.equal(preview.summary.lessons, 1);
  const imported = target.importBackup(text, "replace");
  assert.equal(imported.saved, true);
  assert.equal(JSON.stringify(target.get().lessons), JSON.stringify(source.get().lessons));
  assert.equal(JSON.stringify(target.get().topics), JSON.stringify(source.get().topics));
  assert.equal(target.get().activeWeek, 7);
});

test("merge preserves current conflicts and position while adding absent stable IDs", () => {
  const current = browser().progress;
  current.lesson("shared").notes = "Current note";
  current.topic("shared-topic").understanding = "needs-review";
  const incoming = browser().progress;
  incoming.lesson("shared").notes = "Incoming note";
  incoming.lesson("new-lesson").notes = "Incoming new record";
  incoming.topic("shared-topic").understanding = "independent";
  incoming.topic("new-topic").understanding = "with-help";
  incoming.get().activeWeek = 4;
  incoming.get().position.scroll = 300;
  current.importBackup(incoming.exportBackup(), "merge");
  assert.equal(current.lesson("shared").notes, "Current note");
  assert.equal(current.lesson("new-lesson").notes, "Incoming new record");
  assert.equal(current.topic("shared-topic").understanding, "needs-review");
  assert.equal(current.topic("new-topic").understanding, "with-help");
  assert.equal(current.get().activeWeek, 1);
  assert.equal(current.get().position.scroll, 0);
});

test("unavailable and full storage remain honest, retain memory, and support export", () => {
  for (const options of [{ blocked: true }, { full: true }]) {
    const { progress } = browser(options);
    progress.lesson("variance-sd").notes = "Do not lose this tab's note.";
    assert.equal(progress.save(), false);
    assert.equal(progress.storageAvailable, false);
    assert.match(progress.message, /export a backup/i);
    assert.ok(progress.exportBackup().includes("Do not lose this tab's note."));
  }
});

test("viewing a blank record does not prevent importing actual work for that same ID", () => {
  const current = browser().progress;
  current.lesson("variance-sd");
  current.topic("variance");
  const incoming = browser().progress;
  incoming.lesson("variance-sd").notes = "My earlier study note";
  incoming.lesson("variance-sd").attempts["exercise-1"] = true;
  incoming.topic("variance").understanding = "with-help";
  current.importBackup(incoming.exportBackup(), "merge");
  assert.equal(current.lesson("variance-sd").notes, "My earlier study note");
  assert.equal(current.lesson("variance-sd").attempts["exercise-1"], true);
  assert.equal(current.topic("variance").understanding, "with-help");
});

test("unreadable stored progress is protected until explicit recovery", () => {
  const records = new Map([[key, "{ broken backup"], ["another-app", "keep me"]]);
  const { progress } = browser({ records });
  assert.equal(progress.protectedData, true);
  progress.lesson("variance-sd").notes = "Temporary";
  assert.equal(progress.save(), false);
  assert.equal(records.get(key), "{ broken backup");
  assert.match(progress.message, /left untouched/);
  progress.reset();
  assert.equal(progress.protectedData, false);
  assert.equal(JSON.parse(records.get(key)).position.lesson, "mean-variance-start");
  assert.equal(records.get("another-app"), "keep me");
});

test("invalid imports fail before mutating current data", () => {
  const { progress } = browser();
  progress.lesson("variance-sd").notes = "Preserve my work.";
  const original = progress.exportBackup();
  const invalid = [];
  invalid.push("not json");
  invalid.push('{"__proto__":{"polluted":true}}');
  invalid.push(original.replace('"version": 1', '"version": 2'));
  invalid.push(original.replace('"minutes": 0', '"minutes": -1'));
  invalid.push(original.replace('"minutes": 0', '"minutes": 1e999'));
  invalid.push(original.replace('"readingComplete": false', '"readingComplete": "yes"'));
  invalid.push(original.replace('"updatedAt": null', '"updatedAt": "2026-02-30T00:00:00.000Z"'));
  invalid.push(original.replace('"activeWeek": 1', '"activeWeek": 0'));
  invalid.push(original.replace('"status": "not-started"', '"status": "mastered"'));
  invalid.push("x".repeat(5 * 1024 * 1024 + 1));
  for (const text of invalid) {
    assert.throws(() => progress.importBackup(text, "replace"));
    assert.equal(progress.exportBackup(), original);
  }
  assert.equal({}.polluted, undefined);
});

test("version-one backups without activeWeek retain the established default", () => {
  const { progress } = browser();
  const value = JSON.parse(progress.exportBackup());
  delete value.activeWeek;
  assert.equal(progress.validateImport(JSON.stringify(value)).data.activeWeek, 1);
});
