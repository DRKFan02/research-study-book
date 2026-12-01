# Verification record

Checked on November 30, 2026 (Pacific time).

- All 15 focused Node tests passed: stable course IDs and references, lessons and downloads, representative arithmetic, progress persistence, versioned import/export, merge conflicts, storage failures, invalid backups, and preservation after content reordering.
- The complete Python and R analysis scripts ran against both saved CSV datasets. The summaries agreed, including missing-value counts. The hand exercise, shifted data, scaled data, and outlier examples agreed in both languages. Python used NumPy 2.1.3, pandas 2.2.3, and Matplotlib 3.10.0; R was 4.5.2.
- The documented `node serve.cjs` launch was checked in Chrome. Browser checks covered all 16 chapter destinations and 75 section outlines, direct lesson links, previous/next navigation, Back/Forward, planned-week selection, glossary search, persisted notes/answers/status/time, and unassessed understanding after self-reported work.
- Desktop and 390-pixel mobile layouts were inspected. Mobile content did not overflow the page horizontally. The mobile contents menu and week selector worked.
- A JSON backup downloaded with the expected test fields. Pasted JSON passed the import preview and merge preserved conflicting current notes. Replacement displayed an explicit confirmation; replacement semantics also passed automated tests.
- The initial GitHub Actions build and Pages deployment succeeded. Only the public `website/` directory was included in the Pages artifact.

## Limits of this verification

The browser automation policy does not permit direct `file:` navigation, so direct-open behavior and completely disconnected browsing were not verified. Use the tested local-server method for dependable local access. Core source assets have no remote runtime dependencies; external reading assignments need internet access.

Browser automation later stopped because it could not reliably determine a Windows browser URL. This prevented completing the replacement-confirmation browser test, print-preview inspection, a final live-site browser pass, and removal of the labeled test record on the local preview origin. The hosted origin starts with a separate, empty record. The local preview's temporary record has 12 test minutes and notes prefixed with “QA”; it is not learner evidence. If using that exact local origin, inspect **My notebook** and reset those test entries before studying. Other browser profiles have their own separate storage.

Local file selection by the browser automation required an extension permission that was not granted. The website supports normal file selection and an alternative **Or paste a JSON backup** control; both feed the same validated import path.
