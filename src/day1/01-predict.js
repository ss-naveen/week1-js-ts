// Exercise 1: Predict the output.
// BEFORE running, write your prediction next to each line in a comment.
// Then run:  node src/day1/01-predict.js
// For every prediction you got wrong, write one sentence on WHY in your notes.

console.log("--- A. Hoisting and the temporal dead zone ---");
console.log(typeof hoistedVar);          // prediction:
var hoistedVar = 1;
try {
  console.log(blockScoped);              // prediction:
} catch (e) {
  console.log(e.constructor.name);       // prediction:
}
let blockScoped = 2;
console.log(sayHi());                    // prediction:
function sayHi() { return "hi"; }

console.log("--- B. Equality and types ---");
console.log(typeof null);                // prediction:
console.log(null == undefined);          // prediction:
console.log(null === undefined);         // prediction:
console.log(0 == "");                    // prediction:
console.log(NaN === NaN);                // prediction:
console.log(Number.isNaN(Number("abc"))); // prediction:
console.log(0.1 + 0.2 === 0.3);          // prediction:
console.log([] == false);                // prediction:
console.log(Boolean([]));                // prediction:

console.log("--- C. Reference semantics (no structs here!) ---");
const a = { name: "Ada", tags: ["swift"] };
const b = a;
b.name = "Grace";
console.log(a.name);                     // prediction:
const c = { ...a };
c.name = "Linus";
c.tags.push("js");
console.log(a.name, a.tags);             // prediction:
const frozen = Object.freeze({ n: 1, inner: { n: 1 } });
try {
  frozen.n = 2;                          // hint: this file is an ES module ("type": "module")
} catch (e) {
  console.log(e.constructor.name);       // prediction:
}
frozen.inner.n = 2;
console.log(frozen.n, frozen.inner.n);   // prediction:

console.log("--- D. var in a loop + async callbacks ---");
// Bonus prediction: will the D lines print before or after section E? (Day 3 explains why.)
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var i:", i), 0);   // prediction:
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let j:", j), 0);   // prediction:
}

console.log("--- E. Falsy values and ?? vs || ---");
const settings = { retries: 0, title: "" };
console.log(settings.retries || 3);      // prediction:
console.log(settings.retries ?? 3);      // prediction:
console.log(settings.title || "Untitled"); // prediction:
console.log(settings.missing?.deep ?? "none"); // prediction:
