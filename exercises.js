/**
 * JavaScript Callbacks — Exercises
 * Source: https://javascript.info/callbacks
 *
 * How to use these exercises:
 *   1. READ the prediction prompt before writing any code.
 *   2. Write your prediction in a comment.
 *   3. Implement and run it.
 *   4. Answer the reflection question at the end of each exercise.
 *
 * Run in Node.js:  node exercises.js
 * Or paste individual blocks in your browser console (F12 → Console).
 */

// ─────────────────────────────────────────────────────────────────────────────
// EXERCISE 1 — Synchronous callbacks  (★☆☆☆)
// ─────────────────────────────────────────────────────────────────────────────
//
// BEFORE YOU CODE — predict:
//   repeat(3, ...) will call action with i = 0, 1, 2.
//   What exact lines will appear in the console?
//   Write your prediction here:
//
//   My prediction:
//   Line 1:
//   Line 2:
//   Line 3:
//
// Task: Complete `repeat` so it calls `action(i)` for i = 0, 1, ..., times-1.

function repeat(_times, _action) {
  // TODO: rename _times → times and _action → action, then write a for-loop
}

repeat(3, (i) => console.log(`Iteration ${i}`));

// AFTER you run it:
//   Was your prediction right? If not — what did you expect that was different?

// Hint: `action` is just a variable holding a function. Call it like action(i).

// ─────────────────────────────────────────────────────────────────────────────
// EXERCISE 2 — Async callbacks with setTimeout  (★★☆☆)
// ─────────────────────────────────────────────────────────────────────────────
//
// BEFORE YOU CODE — predict the output ORDER of the three console.logs below.
//   There is a console.log("start"), one inside the callback, and console.log("end").
//   In what order do you think they print?
//
//   My prediction (circle one):
//     a) start → Hello, Maria! → end
//     b) start → end → Hello, Maria!
//     c) Hello, Maria! → start → end
//   My reasoning:
//
// Task: Implement delayedGreet(name, delayMs, callback).
//   After delayMs milliseconds it should call callback with "Hello, <name>!".

function delayedGreet(_name, _delayMs, _callback) {
  // TODO: rename the parameters (remove the _), then use setTimeout
}

console.log("start");
delayedGreet("Maria", 500, (greeting) => console.log(greeting));
console.log("end");

// Expected output:
//   start
//   end
//   Hello, Maria!   ← 500 ms later

// AFTER you run it:
//   Many people predict (a). If you did — what mental model led you there?
//   How does the corrected model change how you think about async code?

// Hint: setTimeout schedules work for later. JavaScript does not pause —
//       it moves to the next line immediately.

// ─────────────────────────────────────────────────────────────────────────────
// EXERCISE 3 — Error-first callbacks  (★★★☆)
// ─────────────────────────────────────────────────────────────────────────────
//
// BEFORE YOU CODE — spot the bug:
//   A student wrote this implementation. What is wrong with it?
//
//   function fetchUser(id, callback) {
//     if (!Number.isInteger(id) || id <= 0) {
//       callback(new Error("Invalid id"));
//       // ← no return statement here
//     }
//     setTimeout(() => callback(null, { id, name: "User " + id }), 300);
//   }
//
//   My diagnosis: what happens when fetchUser(-1, ...) is called?
//
// Task: Implement fetchUser correctly (fix the bug above).
//   - Invalid id → call callback(new Error("Invalid id")) then STOP
//   - Valid id   → wait 300 ms, then call callback(null, { id, name: "User " + id })

function fetchUser(_id, _callback) {
  // TODO: rename the parameters (remove the _), then validate and fetch
}

fetchUser(-1, (err, user) => {
  if (err) { console.error("Error:", err.message); return; }
  console.log("User:", user);
});
// → Error: Invalid id

fetchUser(3, (err, user) => {
  if (err) { console.error("Error:", err.message); return; }
  console.log("User:", user);
});
// → User: { id: 3, name: 'User 3' }  (after 300 ms)

// AFTER you run it:
//   Try running the buggy version (remove the return) and observe what happens.
//   Describe the exact sequence of callback invocations.
//   Why is calling a callback twice a real problem in production systems?

// Hint: Number.isInteger(id) && id > 0  is a clean validation check.
//       Always `return` after calling callback with an error.

// ─────────────────────────────────────────────────────────────────────────────
// EXERCISE 4 — Callback chaining & Pyramid of Doom  (★★★★)
// ─────────────────────────────────────────────────────────────────────────────
//
// BEFORE YOU CODE — read the nested version below (it is commented out).
//   What makes this code hard to maintain?
//   List at least two concrete problems before you refactor anything:
//
//   Problem 1:
//   Problem 2:
//
// The nested "Pyramid of Doom" version (study it, then refactor):
//
// step("Step 1", (err, result) => {
//   if (err) return console.error(err);
//   console.log(result);
//   step("Step 2", (err, result) => {
//     if (err) return console.error(err);
//     console.log(result);
//     step("Step 3", (err, result) => {
//       if (err) return console.error(err);
//       console.log(result);
//       console.log("All steps complete!");
//     });
//   });
// });

function step(name, callback) {
  setTimeout(() => callback(null, `${name} done`), 200);
}

// Task: Refactor the nested version above using named functions so the
//       nesting disappears.
//
// Rules:
//   - Output must stay exactly the same
//   - No inline arrow functions inside step() calls
//   - Define three named functions: afterStep1, afterStep2, afterStep3

// TODO: define afterStep3, afterStep2, afterStep1 (bottom-up — why this order?)
// TODO: start the chain: step("Step 1", afterStep1)

// Expected output (each line ~200 ms apart):
//   Step 1 done
//   Step 2 done
//   Step 3 done
//   All steps complete!

// AFTER you run it:
//   Compare both versions side by side.
//   Does the named-function approach solve the problems you listed above?
//   What does it still NOT fix? (Think about: what happens if you need 10 steps?)
//   This is the question Promises were designed to answer — keep it in mind
//   for the next lesson.

// Hint: Define bottom-up so each function can reference the one after it.
//       afterStep3 references nothing → afterStep2 references afterStep3 → etc.
//       Each named callback has the error-first signature: (err, result)
