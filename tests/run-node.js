// Esegui con: node tests/run-node.js
const vm = require("vm"), fs = require("fs"), path = require("path"), store = {};
global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
global.document = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener() {} };
global.window = global;
["js/products-data.js", "js/auth.js", "js/cart.js", "tests/cart.tests.js"].forEach(f => vm.runInThisContext(fs.readFileSync(path.join(__dirname, "..", f), "utf8"), { filename: f }));
const r = vm.runInThisContext("runCartTests()");
