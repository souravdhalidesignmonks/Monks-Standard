// Rebuilds code.js from src/rules.js + src/checker.js. No dependencies.
// Usage: node build.js
var fs = require("fs");
var src = fs.readFileSync(__dirname + "/src/rules.js", "utf8") + "\n" + fs.readFileSync(__dirname + "/src/checker.js", "utf8");
// Guard: these helpers exist in some AI/testing tools but NOT in Figma's real Plugin API.
var toolOnly = [/figma\.createAutoLayout\s*\(/, /\.query\(\s*["'`]/, /figma\.notify\s*\(\s*\)/, /\.screenshot\s*\(/, /\.placeholder\s*=/];
var bad = toolOnly.filter(function (rx) { return rx.test(src); });
if (bad.length) { console.error("Build stopped: code uses helpers that don't exist in Figma's Plugin API: " + bad.join(", ")); process.exit(1); }
var out = "// DM Standard Checker — built file. Edit src/rules.js or src/checker.js, then run: node build.js\n" + src;
fs.writeFileSync(__dirname + "/code.js", out);
console.log("code.js built (" + Math.round(out.length / 1024) + " KB)");
