#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");
const files = {
  exercises: "apps/mobile/src/data/stoppani-exercises.ts",
  notes: "apps/mobile/src/data/stoppani-exercise-notes.ts",
  anatomy: "apps/mobile/src/data/stoppani-exercise-anatomy.ts",
  muscles: "apps/mobile/src/data/anatomy-muscles.ts",
};

function loadTs(relativePath) {
  const filename = path.join(root, relativePath);
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    fileName: filename,
  }).outputText;
  const sandbox = { exports: {}, module: { exports: {} }, require };
  sandbox.module.exports = sandbox.exports;
  vm.runInNewContext(output, sandbox, { filename });
  return { exports: sandbox.module.exports, source, filename };
}

function fail(message) {
  console.error("FAIL:", message);
  process.exitCode = 1;
}

function check(condition, message) {
  if (!condition) fail(message);
  else console.log("PASS:", message);
}

function duplicateObjectKeys(source, filename, exportName) {
  const ast = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true);
  const duplicates = [];
  function visit(node) {
    if (ts.isVariableDeclaration(node) && node.name.getText(ast) === exportName && node.initializer && ts.isObjectLiteralExpression(node.initializer)) {
      const seen = new Set();
      for (const prop of node.initializer.properties) {
        if (!ts.isPropertyAssignment(prop)) continue;
        const key = prop.name.getText(ast).replace(/^["']|["']$/g, "");
        if (seen.has(key)) duplicates.push(key);
        seen.add(key);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(ast);
  return duplicates;
}

const ex = loadTs(files.exercises);
const no = loadTs(files.notes);
const an = loadTs(files.anatomy);
const mu = loadTs(files.muscles);
const exercises = ex.exports.stoppaniExercises;
const notes = no.exports.stoppaniExerciseNotes;
const anatomy = an.exports.stoppaniExerciseAnatomyDraft;
const muscles = mu.exports.anatomyMuscles;

check(Array.isArray(exercises) && exercises.length === 255, "exercise index contains 255 rows");
const ids = exercises.map(x => x.id);
check(new Set(ids).size === ids.length, "exercise IDs are unique");

const canonical = exercises.filter(x => x.status === "source_contents_checked_visual_review_pending");
const aliases = exercises.filter(x => x.status.startsWith("duplicate_alias_pending_migration"));
check(canonical.length === 255 && aliases.length === 0, "255 canonical rows and no legacy aliases are classified");

const noteIds = Object.keys(notes);
check(noteIds.length === 255 && new Set(noteIds).size === noteIds.length, "255 unique technique-note records exist");
check(canonical.every(x => Object.prototype.hasOwnProperty.call(notes, x.id)), "every canonical exercise has a technique note");
check(noteIds.every(id => ids.includes(id)), "no technique note points to a missing exercise");
check(noteIds.every(id => Number.isInteger(notes[id].sourcePage) && notes[id].sourcePage > 0), "every technique note has a source page");
check(noteIds.every(id => notes[id].extraction !== "variant_text_pending" && notes[id].setup.length > 0 && notes[id].execution.length > 0), "all exercise variants have source-specific setup and execution notes");
check(noteIds.every(id => notes[id].extraction === "text_checked_visual_pending" && Array.isArray(notes[id].setup) && notes[id].setup.length > 0 && Array.isArray(notes[id].execution) && notes[id].execution.length > 0), "every technique note has source-checked setup and execution steps");

const anatomyIds = Object.keys(anatomy);
check(anatomyIds.length === 255 && new Set(anatomyIds).size === anatomyIds.length, "255 unique anatomy mappings exist");
check(canonical.every(x => Object.prototype.hasOwnProperty.call(anatomy, x.id)), "every canonical exercise has an anatomy mapping");
check(aliases.every(x => !Object.prototype.hasOwnProperty.call(anatomy, x.id)), "legacy aliases remain unmapped");
check(anatomyIds.every(id => ids.includes(id)), "no anatomy mapping points to a missing exercise");

const muscleIds = muscles.map(x => x.id);
check(muscleIds.length === 49 && new Set(muscleIds).size === muscleIds.length, "49 unique anatomy dictionary IDs exist");
const referenced = anatomyIds.flatMap(id => {
  const item = anatomy[id];
  return [...item.primaryMuscleIds, ...item.secondaryMuscleIds, ...item.stabilizerMuscleIds];
});
const unknown = [...new Set(referenced.filter(id => !muscleIds.includes(id)))];
check(unknown.length === 0, "all anatomy muscle references resolve to the dictionary" + (unknown.length ? ": " + unknown.join(", ") : ""));

const badDrafts = anatomyIds.filter(id => anatomy[id].confidence !== "draft" || anatomy[id].reviewStatus !== "anatomy_hypothesis_requires_expert_review");
check(badDrafts.length === 0, "all anatomy mappings retain explicit draft/review status");

const duplicateAnatomyKeys = duplicateObjectKeys(an.source, an.filename, "stoppaniExerciseAnatomyDraft");
check(duplicateAnatomyKeys.length === 0, "anatomy object has no duplicate literal keys");
const duplicateNoteKeys = duplicateObjectKeys(no.source, no.filename, "stoppaniExerciseNotes");
check(duplicateNoteKeys.length === 0, "technique notes object has no duplicate literal keys");

console.log("\nSummary: " + (process.exitCode ? "FAILED" : "all data integrity checks passed"));
