/* Private study data stays in this browser. No network requests are made here. */
(function () {
  "use strict";

  const key = "research-study-book.progress.v1";
  const maxSize = 5 * 1024 * 1024;
  const workStates = ["not-started", "in-progress", "completed", "ready", "reviewed"];
  const understandingStates = ["not-assessed", "with-help", "independent", "needs-review"];
  let data = emptyData();
  let storage = null;
  let available = false;
  let protectedData = false;
  let message = "Progress has not been loaded yet.";

  function emptyData() {
    return {
      version: 1,
      updatedAt: null,
      activeWeek: 1,
      position: { week: 1, chapter: "ch1", lesson: "mean-variance-start", section: "", scroll: 0 },
      lessons: {},
      topics: {}
    };
  }

  function emptyLesson() {
    return {
      status: "not-started", readingComplete: false, attempts: {}, answers: {},
      notes: "", questions: "", minutes: 0, confidence: "", reviewRequested: false,
      feedback: "", nextStep: ""
    };
  }

  function isObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function checkId(id) {
    if (typeof id !== "string" || !/^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,159}$/.test(id) ||
        id === "__proto__" || id === "constructor" || id === "prototype") {
      throw new Error("A lesson, topic, or exercise identifier is invalid.");
    }
    return id;
  }

  function readText(value, name, limit = 50000) {
    if (typeof value !== "string" || value.length > limit) {
      throw new Error(name + " must be text no longer than " + limit + " characters.");
    }
    return value;
  }

  function readBoolean(value, name) {
    if (typeof value !== "boolean") throw new Error(name + " must be true or false.");
    return value;
  }

  function readNumber(value, name, maximum) {
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > maximum) {
      throw new Error(name + " must be a finite, nonnegative number no greater than " + maximum + ".");
    }
    return value;
  }

  function checkFields(value, names, name) {
    if (!isObject(value)) throw new Error(name + " must be an object.");
    for (const field of Object.keys(value)) {
      if (!names.includes(field)) throw new Error("Unrecognized field in " + name + ": " + field);
    }
  }

  function readPosition(value) {
    checkFields(value, ["week", "chapter", "lesson", "section", "scroll"], "Reading position");
    const week = readNumber(value.week, "Week", 10000);
    if (!Number.isInteger(week) || week < 1) throw new Error("Week must be a positive whole number.");
    return {
      week: week,
      chapter: checkId(value.chapter),
      lesson: checkId(value.lesson),
      section: value.section === "" ? "" : checkId(value.section),
      scroll: readNumber(value.scroll, "Reading position", 100000000)
    };
  }

  function readLesson(value) {
    const result = emptyLesson();
    checkFields(value, Object.keys(result), "Lesson record");
    for (const field of Object.keys(result)) {
      if (!Object.hasOwn(value, field)) continue;
      if (field === "status") {
        if (!workStates.includes(value.status)) throw new Error("Unrecognized work status.");
        result.status = value.status;
      } else if (field === "readingComplete" || field === "reviewRequested") {
        result[field] = readBoolean(value[field], field);
      } else if (field === "minutes") {
        result.minutes = readNumber(value.minutes, "Study minutes", 1000000);
      } else if (field === "attempts" || field === "answers") {
        if (!isObject(value[field]) || Object.keys(value[field]).length > 2000) {
          throw new Error("Exercise records must be an object with at most 2,000 entries.");
        }
        for (const id of Object.keys(value[field])) {
          checkId(id);
          result[field][id] = field === "attempts"
            ? readBoolean(value[field][id], "Exercise attempted")
            : readText(value[field][id], "Exercise answer");
        }
      } else {
        result[field] = readText(value[field], field, field === "confidence" ? 100 : 50000);
      }
    }
    return result;
  }

  function validateImport(text) {
    if (typeof text !== "string" || text.length > maxSize) {
      throw new Error("Choose a JSON progress backup smaller than 5 MB.");
    }
    let value;
    try {
      value = JSON.parse(text, function (name, item) {
        if (name === "__proto__" || name === "constructor" || name === "prototype") {
          throw new Error("Unsafe property name.");
        }
        return item;
      });
    } catch (error) {
      throw new Error("This is not a valid, safe JSON progress backup. " + error.message);
    }
    checkFields(value, ["version", "updatedAt", "activeWeek", "position", "lessons", "topics"], "Backup");
    if (value.version !== 1) throw new Error("Unsupported backup version. This book reads version 1 backups.");
    const result = emptyData();
    if (Object.hasOwn(value, "activeWeek")) {
      result.activeWeek = readNumber(value.activeWeek, "Active week", 1000);
      if (!Number.isInteger(result.activeWeek) || result.activeWeek < 1) {
        throw new Error("Active week must be a whole number between 1 and 1,000.");
      }
    }
    if (value.updatedAt !== null) {
      if (typeof value.updatedAt !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value.updatedAt) ||
          !Number.isFinite(Date.parse(value.updatedAt)) || new Date(value.updatedAt).toISOString() !== value.updatedAt) {
        throw new Error("The backup timestamp is invalid.");
      }
      result.updatedAt = value.updatedAt;
    }
    result.position = readPosition(value.position);
    if (!isObject(value.lessons) || Object.keys(value.lessons).length > 10000 ||
        !isObject(value.topics) || Object.keys(value.topics).length > 10000) {
      throw new Error("A backup must contain lesson and topic objects with at most 10,000 entries each.");
    }
    let answers = 0;
    let attempted = 0;
    for (const id of Object.keys(value.lessons)) {
      checkId(id);
      result.lessons[id] = readLesson(value.lessons[id]);
      for (const answer of Object.values(result.lessons[id].answers)) {
        if (answer.trim()) answers += 1;
      }
      for (const attempt of Object.values(result.lessons[id].attempts)) {
        if (attempt) attempted += 1;
      }
    }
    for (const id of Object.keys(value.topics)) {
      checkId(id);
      const topic = value.topics[id];
      checkFields(topic, ["understanding", "evidence"], "Topic record");
      if (!understandingStates.includes(topic.understanding)) throw new Error("Unrecognized understanding status.");
      result.topics[id] = { understanding: topic.understanding, evidence: readText(topic.evidence, "Review evidence") };
    }
    return {
      data: result,
      summary: { lessons: Object.keys(result.lessons).length, topics: Object.keys(result.topics).length,
        answers: answers, attempted: attempted, updatedAt: result.updatedAt }
    };
  }

  function load() {
    data = emptyData();
    protectedData = false;
    available = false;
    storage = null;
    try {
      storage = window.localStorage;
      const saved = storage.getItem(key);
      if (saved !== null) {
        try {
          data = validateImport(saved).data;
        } catch (error) {
          protectedData = true;
          message = "Existing browser data could not be read and has been left untouched. " +
            "Changes are temporary until you explicitly import a valid backup or reset. " + error.message;
        }
      }
      const probe = key + ".storage-test";
      storage.setItem(probe, "available");
      storage.removeItem(probe);
      available = true;
      if (!protectedData) message = "Progress is saved only in this browser. Export a backup to transfer it.";
    } catch (error) {
      message = "Browser storage is unavailable or full. Changes stay in this tab for now; export a backup before leaving.";
    }
    return data;
  }

  function save() {
    if (protectedData) return false;
    let clean;
    try {
      clean = validateImport(JSON.stringify(data)).data;
    } catch (error) {
      message = "Progress was not saved: " + error.message + " Existing browser data was left untouched.";
      return false;
    }
    data.updatedAt = new Date().toISOString();
    clean.updatedAt = data.updatedAt;
    if (!storage) {
      available = false;
      message = "Browser storage is unavailable. Changes stay in this tab; export a backup before leaving.";
      return false;
    }
    try {
      storage.setItem(key, JSON.stringify(clean));
      available = true;
      message = "Saved in this browser. Export a backup to transfer your progress.";
      return true;
    } catch (error) {
      available = false;
      message = "Browser storage is unavailable or full. Changes stay in this tab; export a backup before leaving.";
      return false;
    }
  }

  function lesson(id) {
    checkId(id);
    if (!Object.hasOwn(data.lessons, id)) data.lessons[id] = emptyLesson();
    return data.lessons[id];
  }

  function topic(id) {
    checkId(id);
    if (!Object.hasOwn(data.topics, id)) data.topics[id] = { understanding: "not-assessed", evidence: "" };
    return data.topics[id];
  }

  function setPosition(position) {
    data.position = readPosition(position);
    return save();
  }

  function exportBackup() {
    const clean = validateImport(JSON.stringify(data)).data;
    return JSON.stringify(clean, null, 2);
  }

  function hasLessonWork(item) {
    for (const attempt of Object.values(item.attempts)) {
      if (attempt) return true;
    }
    for (const answer of Object.values(item.answers)) {
      if (answer.trim()) return true;
    }
    return Boolean(item.status !== "not-started" || item.readingComplete || item.notes || item.questions ||
      item.minutes || item.confidence || item.reviewRequested || item.feedback || item.nextStep);
  }

  function hasTopicWork(item) {
    return item.understanding !== "not-assessed" || Boolean(item.evidence);
  }

  // The caller must show the preview and ask the learner to choose a mode.
  function importBackup(text, mode) {
    if (mode !== "merge" && mode !== "replace") {
      throw new Error("Choose merge or replace explicitly before importing.");
    }
    const backup = validateImport(text);
    if (mode === "replace") {
      data = backup.data;
    } else {
      for (const id of Object.keys(backup.data.lessons)) {
        if (!Object.hasOwn(data.lessons, id) || !hasLessonWork(data.lessons[id])) {
          data.lessons[id] = backup.data.lessons[id];
        }
      }
      for (const id of Object.keys(backup.data.topics)) {
        if (!Object.hasOwn(data.topics, id) || !hasTopicWork(data.topics[id])) {
          data.topics[id] = backup.data.topics[id];
        }
      }
    }
    protectedData = false;
    return { saved: save(), summary: backup.summary };
  }

  // The caller must request confirmation before reset; this does not clear other site data.
  function reset() {
    data = emptyData();
    protectedData = false;
    return save();
  }

  function report(lessons) {
    const titles = {};
    for (const item of lessons || []) titles[item.id] = item.title;
    const lines = ["Study update", "Active study week: " + data.activeWeek + ".", "Current reading: Week " + data.position.week + ", " +
      (titles[data.position.lesson] || data.position.lesson) + ".", ""];
    let included = 0;
    let minutes = 0;
    const workLabels = { "not-started": "Not started", "in-progress": "In progress",
      completed: "Completed by learner", ready: "Ready for review", reviewed: "Reviewed (manually recorded)" };
    for (const id of Object.keys(data.lessons)) {
      const item = data.lessons[id];
      const attempts = [];
      for (const exercise of Object.keys(item.attempts)) {
        if (item.attempts[exercise]) attempts.push(exercise);
      }
      if (!hasLessonWork(item)) continue;
      included += 1;
      lines.push(titles[id] || id);
      lines.push("Work status: " + workLabels[item.status] + "; reading completion reported: " + (item.readingComplete ? "yes" : "no") + ".");
      lines.push("Exercises attempted: " + (attempts.length ? attempts.join(", ") : "none reported") + ".");
      for (const exercise of Object.keys(item.answers)) {
        if (item.answers[exercise].trim()) lines.push("Answer / file reference (" + exercise + "): " + item.answers[exercise]);
      }
      if (item.notes) lines.push("Notes: " + item.notes);
      if (item.questions) lines.push("Questions / confusion: " + item.questions);
      lines.push("Confidence: " + (item.confidence || "not entered") + ".");
      if (item.minutes > 0) {
        lines.push("Approximate study time: " + item.minutes + " minutes.");
        minutes += item.minutes;
      }
      if (item.reviewRequested) lines.push("Review requested: yes.");
      if (item.feedback) lines.push("Feedback entered after review: " + item.feedback);
      if (item.nextStep) lines.push("Requested feedback / next step: " + item.nextStep);
      lines.push("");
    }
    if (!included) lines.push("No study work, answers, or study time have been recorded yet.", "");
    if (minutes > 0) lines.push("Total entered study time: " + minutes + " minutes.", "");
    const labels = { "not-assessed": "Not yet assessed", "with-help": "Learning with help",
      independent: "Demonstrated independently", "needs-review": "Needs review" };
    let assessed = false;
    for (const id of Object.keys(data.topics)) {
      const item = data.topics[id];
      if (item.understanding !== "not-assessed" || item.evidence) {
        assessed = true;
        lines.push("Topic " + id + ": " + labels[item.understanding] + "." + (item.evidence ? " Evidence / feedback: " + item.evidence : ""));
      }
    }
    if (!assessed) lines.push("Topic understanding: not yet assessed.");
    lines.push("", "Please review the work above, explain mistakes, and suggest the next practice step. Reading completion alone is not evidence of independent understanding.");
    return lines.join("\n");
  }

  window.Progress = {
    load: load, get: function () { return data; }, save: save, lesson: lesson, topic: topic,
    setPosition: setPosition, exportBackup: exportBackup, validateImport: validateImport,
    importBackup: importBackup, reset: reset, report: report,
    get storageAvailable() { return available; },
    get message() { return message; },
    get protectedData() { return protectedData; }
  };
})();
