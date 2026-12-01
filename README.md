[Hosted book](https://drkfan02.github.io/research-study-book/) · [GitHub source](https://github.com/DRKFan02/research-study-book)

# Research Study Book

A static textbook for statistics, mathematics, research methods, and machine learning. Week 1 contains six detailed lessons; later chapters have navigable outlines, prerequisites, objectives, and reading suggestions. Study estimates are flexible. Work advances after review, not on a calendar.

## Begin and navigate

Begin at [Week 1, lesson 1: Mean and variance](https://drkfan02.github.io/research-study-book/#/lesson/mean-variance-start). The table of contents and week selector provide access to the whole plan. Search covers lessons, chapter outlines, and glossary entries. “Continue where I left off” restores the saved reading position; Previous and Next follow the Week 1 sequence. Future topics remain open for browsing and are labeled planned.

## Run locally

Open `website/index.html` directly in a modern browser. Scripts, styles, lessons, formulas, and diagrams are local files, with no runtime CDN dependency. External readings require internet access. Download the complete website folder for local reading; the hosted site does not install an offline cache.

For a consistent local browser origin, install Node.js if needed and run this command from the repository folder:

```text
node serve.cjs
```

Open the local URL printed by the server. Keep the hostname and port consistent when returning to your saved work. Some browsers restrict storage or clipboard access on local files; the site reports unavailable storage and provides a manual copy fallback. Stop the server with Ctrl+C.

The Python and R blocks are copyable text; they do not execute in the browser. Download the CSV and corresponding script together and run them in your Python or R environment. The paired Python analysis uses NumPy, pandas, and Matplotlib. The R analysis uses base R. Dependencies and commands are explained in the paired-analysis lesson.

## Keep learning records private

The repository and GitHub Pages website are **public**. Only educational content and synthetic datasets belong in `website/`. The Pages workflow uploads that directory only. Anything inside it can be published, even if a Git ignore rule matches the file.

Notes, exercise answers, confidence, time, review requests, feedback, and topic evidence are stored in the current browser using local storage. The site sends no progress to a server and cannot contact a chat or provide an AI tutor. Local storage is not encrypted; another person using the same browser profile can access it.

The local file, local server, and hosted site do not automatically share progress. Different browsers and devices have separate records. Clearing browser data can remove the record. Use **My notebook → Export JSON backup** regularly and before changing locations. The versioned backup includes notes, answers, feedback, and reading position.

To transfer a record, choose the backup under **My notebook** and review the import preview:

If file selection is unavailable, expand **Or paste a JSON backup**, paste the exported file's text, and preview it. Both routes use the same validation and confirmation controls.

- **Merge** keeps existing lesson/topic work and fills absent or untouched records. It keeps the current active week and position.
- **Replace** explicitly replaces the current record, including active week and position. Export the current record first if you want to retain it.

Reset requires confirmation and affects this browser’s book record only. If storage is unavailable, changes remain in the current tab; export before leaving.

Use **Copy study update** or **Download study report**, review the text, and paste it into your chat when ready. File references in the report do not attach the files. Attach private answer files yourself when you want them reviewed.

Save backups and answer files outside the repository, or in the ignored root `.private/` folder. Never put them inside `website/`. `.gitignore` covers the book’s `study-progress*.json` and `study-report*.txt` exports, common answer-file names, and private folders, but it cannot recognize every sensitive filename. Inspect `git status` and the staged diff before committing.

## Statuses mean different things

| Dimension | States | Meaning |
| --- | --- | --- |
| Availability | Available; planned | Whether the detailed lesson has been written |
| Work | Not started; in progress; completed by learner; ready for review; reviewed | Reported work and review status |
| Understanding | Not yet assessed; learning with help; demonstrated independently; needs review | Evidence about a topic, recorded after review |

Reading, opening a solution, checking a number, and reporting completion do not automatically establish independent understanding. The initial record starts in Week 1 with no reviewed exercises and no assessed understanding.

## Edit or add content

| File | Responsibility |
| --- | --- |
| `website/index.html` | Accessible application shell and dialogs |
| `website/styles.css` | Reading, responsive, and print layouts |
| `website/app.js` | Hash navigation, search, lesson rendering, and controls |
| `website/lessons.js` | Detailed lessons, exercises, hints, and separate solutions |
| `website/curriculum.js` | Parts, chapters, planned sections, weeks, resources, and glossary |
| `website/progress.js` | Versioned local storage, validation, import/export, and reports |
| `website/downloads/` | Public synthetic data and teaching scripts |
| `tests/` | Focused content and progress checks |

To add a lesson, copy an existing object in `window.LESSONS`, assign a new stable `id`, and set its chapter, week, objectives, prerequisites, topics, sections, and exercises. Put it in the intended lesson sequence. Add any new week or chapter to `window.CURRICULUM`; keep outlines honest about what is still planned. New HTML content must be trusted, original educational content. Escape angle brackets inside code examples.

Preserve existing **lesson, section, exercise, and topic IDs** when changing prose or order. They identify direct links and private records; renaming them can disconnect old work. Do not reuse an old ID for a different concept. If the progress schema changes, add an explicit version migration rather than clearing storage. Unknown or invalid stored records are protected from silent replacement.

Lesson links use `#/lesson/LESSON-ID`; section links append `/SECTION-ID`. Chapter links use `#/chapter/CHAPTER-ID`. Keep assets relative to `website/` so direct-open use and the GitHub project subpath both work. Formulas currently use accessible text and HTML superscripts/subscripts, so no math library is needed.

For every detailed lesson, keep the slow symbol introductions, worked numerical example, Python/R convention comparison, exercises, separate hints/solutions, research interpretation, readiness checkpoint, and concrete reading assignment. Check source section names and links before adding an assignment. Do not publish learner answers as lesson content.

## Check changes

Run from the repository folder:

```text
node --test tests/*.test.cjs
node --check website/app.js
node --check website/progress.js
node --check website/curriculum.js
node --check website/lessons.js
```

Also inspect the site in a browser after relevant changes: direct lesson and section links, Back/Forward, search, reading-position reload, notes/answers persistence, backup round trip, planned labels, mobile widths, keyboard focus, and print layout. Use disposable browser test data, then remove that test record. Keep representative Python/R numerical checks separate from learner scripts. Do not equate passing structural tests with a completed browser review.

## Publish

GitHub Pages uses **GitHub Actions** as the publishing source. A push to `main` runs `.github/workflows/pages.yml`: check the content and storage code, upload `website/`, and deploy that artifact. It can also be started manually from the Actions tab. The hosted link above is served after a successful Pages deployment.

Check the workflow result and the actual hosted URL after publishing. Verify nested hash links, relative assets, formulas, and navigation under `/research-study-book/`. The workflow follows [GitHub’s custom Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). No API key, backend, database, login, paid service, reminder, or automatic tutoring is required for the book.
