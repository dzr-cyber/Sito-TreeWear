// Esegui con: node tests/run-node.js
const vm = require("vm"), fs = require("fs"), path = require("path"), store = {};
global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
global.document = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener() {} };
global.window = global;
["js/products-data.js", "js/auth.js", "js/cart.js", "tests/cart.tests.js"].forEach(f => vm.runInThisContext(fs.readFileSync(path.join(__dirname, "..", f), "utf8"), { filename: f }));
const r = vm.runInThisContext("runCartTests()");
r.forEach(x => console.log((x.ok ? "✔ " : "✘ ") + x.name + (x.ok ? "" : ` (ottenuto ${x.got}, atteso ${x.want})`)));
console.log(`\n${r.filter(x => x.ok).length}/${r.length} test superati`); process.exit(r.every(x => x.ok) ? 0 : 1);
