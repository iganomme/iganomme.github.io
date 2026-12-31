#!/usr/bin/env node
/**
 * Formats data.js so each record (person, item, event, name, site section,
 * pic, photo, book, trail) sits on its own line, and proves via deepStrictEqual
 * that the parsed window.DATA object is 100% identical before and after.
 *
 * Usage:
 *   node format_data_js.js <input.js> --check
 *   node format_data_js.js <input.js> --out <output.js>
 *   node format_data_js.js <input.js> --write
 */
const assert = require("assert");
const fs = require("fs");
const vm = require("vm");

function parseData(source) {
  const ctx = { window: {}, document: { addEventListener: () => {} } };
  vm.runInNewContext(source, ctx);
  if (!ctx.window || typeof ctx.window.DATA !== "object" || ctx.window.DATA === null) {
    throw new Error("Could not parse window.DATA from file.");
  }
  return JSON.parse(JSON.stringify(ctx.window.DATA));
}

function formatDataObject(obj) {
  const topKeys = Object.keys(obj);
  const out = ["window.DATA = {"];
  topKeys.forEach((key, ki) => {
    const val = obj[key];
    const topComma = ki < topKeys.length - 1 ? "," : "";
    if (Array.isArray(val)) {
      out.push(`  ${JSON.stringify(key)}: [`);
      val.forEach((el, ei) => {
        const c = ei < val.length - 1 ? "," : "";
        out.push(`    ${JSON.stringify(el)}${c}`);
      });
      out.push(`  ]${topComma}`);
    } else if (val && typeof val === "object") {
      const subKeys = Object.keys(val);
      out.push(`  ${JSON.stringify(key)}: {`);
      subKeys.forEach((sk, si) => {
        const c = si < subKeys.length - 1 ? "," : "";
        out.push(`    ${JSON.stringify(sk)}: ${JSON.stringify(val[sk])}${c}`);
      });
      out.push(`  }${topComma}`);
    } else {
      out.push(`  ${JSON.stringify(key)}: ${JSON.stringify(val)}${topComma}`);
    }
  });
  out.push("};");
  return out.join("\n");
}

function formatFile(source) {
  const m = /window\.DATA\s*=\s*/.exec(source);
  if (!m) throw new Error("Expected window.DATA assignment");
  const start = m.index;
  const afterEq = start + m[0].length;
  let end = -1;
  if (source.slice(afterEq).startsWith("{\n")) {
    const closeIdx = source.indexOf("\n};", afterEq);
    if (closeIdx === -1) throw new Error("Could not find closing \\n}; for formatted window.DATA");
    end = closeIdx + 3;
  } else {
    const nl = source.indexOf("\n", start);
    end = nl === -1 ? source.length : nl;
  }
  const prefix = source.slice(0, start);
  const suffix = source.slice(end);
  const originalData = parseData(source);
  const formatted = prefix + formatDataObject(originalData) + suffix;
  const reparsedData = parseData(formatted);
  assert.deepStrictEqual(reparsedData, originalData);
  return { formatted, originalData, reparsedData };
}

function checkRequiredRuntimeExports(source) {
  const missing = [];
  if (!/\bwindow\.DATA\s*=/.test(source)) missing.push("window.DATA");
  if (!/\bwindow\.PIC\s*=/.test(source)) missing.push("window.PIC=");
  if (!/document\.addEventListener\(\s*['"]error['"]/.test(source)) missing.push("image error listener (document.addEventListener('error',...))");
  if (missing.length) {
    throw new Error(`Missing required data.js runtime export(s): ${missing.join(", ")}`);
  }
}

const args = process.argv.slice(2);
const inputPath = args[0];
if (!inputPath) {
  console.error("Usage: node format_data_js.js <input.js> [--check | --write | --out <file>]");
  process.exit(2);
}
const raw = fs.readFileSync(inputPath, "utf8");
const { formatted, originalData } = formatFile(raw);
const lineCount = formatted.split("\n").length;

if (args.includes("--check")) {
  checkRequiredRuntimeExports(raw);
  if (raw !== formatted) {
    console.error(`NOT formatted: ${inputPath} (${raw.split("\n").length} lines vs expected ${lineCount} lines)`);
    process.exit(1);
  }
  console.log(`OK: ${inputPath} is formatted (${lineCount} lines), runtime exports present, and parses identically.`);
} else if (args.includes("--write")) {
  fs.writeFileSync(inputPath, formatted, "utf8");
  console.log(`Wrote ${inputPath}: ${lineCount} lines, deepStrictEqual passed (${Object.keys(originalData).length} top-level keys).`);
} else {
  const outIdx = args.indexOf("--out");
  if (outIdx !== -1 && args[outIdx + 1]) {
    fs.writeFileSync(args[outIdx + 1], formatted, "utf8");
    console.log(`Wrote ${args[outIdx + 1]}: ${lineCount} lines, deepStrictEqual passed (${Object.keys(originalData).length} top-level keys).`);
  } else {
    console.log(`Dry run OK: ${raw.split("\n").length} -> ${lineCount} lines, deepStrictEqual passed.`);
  }
}
