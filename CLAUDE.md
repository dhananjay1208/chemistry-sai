# Chemistry with Sai

## What this is

The React and Vite app for Sai’s Redox Reactions and Equilibrium chapters. Its 11 topics include concept teaching, diagrams, games, ordinary MCQs, the previous-year practice tab and worked numericals.

## Read first

Read the Sai NEET project context two levels above this repository and the app README. The shared `saimcq` skill describes how to author original NEET practice and interpret a learner’s first attempt.

## Key files

- `src/data/` contains the chapter banks. A tracked question carries its permanent `revision.id` and a `missClues` array aligned with its printed choices. A null slot supplies no evidence for a clue.
- `src/data/revisionQuestions.js` contains the 14 clues and their 28 original reserve questions. Each includes four choices, their feedback, a worked explanation and an NCERT locator.
- `src/components/MCQList.jsx` sends the first submitted choice to `src/utils/chemistryRevision.js` from both the topic and solved-paper views. `src/utils/clue-revision.js` renders revision rounds. `src/pages/Home.jsx` mounts the revision panel.
- `scripts/build-offline.mjs` generates `../Sai - Chemistry Chapter Practice.html` with `npm run build:offline`. The regular website uses `npm run build`.

## Status and next use

On 2026-12-11, clue revision was connected to 203 of the 255 ordinary chapter question entries. The remaining entries are still available for chapter practice. Open the portable HTML for offline study. A tagged wrong choice links to the revision panel, where Sai can attempt up to three unseen questions and review her answers at the end.

## Decisions and gotchas

A paper question and its copy in the main chapter share an ID. Keep an item’s ID and the meaning of its options stable when updating the bank. Preserve existing progress under `sai-chem-progress-v1`. Clue revision uses a separate storage key and can export a record for use in another chat. The portable HTML and the website each use the storage of the browser location where Sai opens them.
