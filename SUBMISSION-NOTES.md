# Three-question quiz — submission notes

## What I changed
- Completed the TODOs in `app.js` while keeping the supplied three-question array unchanged.
- Created one answer button for every choice using `textContent`.
- Disabled all choices after the first selection, so repeated clicks cannot count a question more than once.
- Displayed correct/incorrect feedback and the correct answer when a selection is wrong.
- Displayed the final score out of three after the last answer.
- Added a restart button and responsive styling as optional improvements.

## Test results

### Run 1 — all correct
Selections: `h1` → `CSS` → `7`
Expected and observed result: each answer displays “Correct! Well done.”; final score is **3 out of 3**.

### Run 2 — mixed answers
Selections: `p` → `CSS` → `9`
Expected and observed result: first and third answers display incorrect feedback and reveal `h1` and `7`; second displays correct feedback; final score is **1 out of 3**.

### Boundary / failure check
After selecting an answer, the answer buttons become disabled. A second click cannot change the score. The Next button remains disabled until one answer is selected, preventing a question from being skipped without being counted.

## What I learned
I learned to use a state flag (`answered`) to prevent duplicate scoring and to update the page dynamically with JavaScript event listeners and DOM elements.

## Files
- `index.html` — quiz structure
- `style.css` — responsive layout and answer states
- `app.js` — question flow, scoring, feedback, and restart
