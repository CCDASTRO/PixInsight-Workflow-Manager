"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const source = fs.readFileSync(path.join(__dirname, "..", "CCDASTROWorkflowManager.js"), "utf8");
const supported = new Set(["engine", "feature-id", "feature-info", "define", "undef", "include", "if", "ifdef", "ifndef", "ifeq", "ifneq", "iflt", "ifgt", "iflteq", "ifgteq", "else", "endif", "error", "warning", "pragma"]);
for (const line of source.split(/\r?\n/)) {
    const directive = line.match(/^\s*#([\w-]+)/);
    if (directive) assert(supported.has(directive[1]), "Unsupported PJSR directive: " + directive[1]);
}

const includes = source.match(/^#include .*ImageSolverEngine\.js.*$/gm);
assert.deepEqual(includes, ["#include <pjsr/astrometry/ImageSolverEngine.js>"]);
const header = source.slice(0, source.indexOf(includes[0]));
assert.match(header, /^#define SETTINGS_MODULE "CCDASTROWorkflowManager"$/m);
assert.match(header, /^#define TITLE "CCDASTRO Workflow Manager"$/m);
assert.deepEqual(source.match(/^#define VERSION .*$/gm), ['#define VERSION "1.10.2"']);
console.log("PASS PJSR directive syntax, secure solver include, and required script macros");