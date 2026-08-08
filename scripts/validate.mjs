import fs from "node:fs";
import vm from "node:vm";

const REQUIRED_EXTENSION_FILES = [
  "manifest.json",
  "content.js",
  "icon16.png",
  "icon32.png",
  "icon48.png",
  "icon128.png"
];

const REQUIRED_PROJECT_FILES = [
  ...REQUIRED_EXTENSION_FILES,
  "README.md",
  "AGENTS.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "CHANGELOG.md",
  "LICENSE",
  "docs/CHROME_WEB_STORE_LISTING.md",
  "docs/MAINTAINING.md"
];

function fail(message) {
  throw new Error(message);
}

function assert(condition, message) {
  if (!condition) {
    fail(message);
  }
}

for (const path of REQUIRED_PROJECT_FILES) {
  assert(fs.existsSync(path), `Missing required file: ${path}`);
}

const manifest = JSON.parse(fs.readFileSync("manifest.json", "utf8"));

assert(manifest.manifest_version === 3, "manifest_version must be 3");
assert(
  /^\d+\.\d+\.\d+$/.test(manifest.version),
  "manifest version must use MAJOR.MINOR.PATCH"
);
assert(
  !Object.hasOwn(manifest, "permissions") || manifest.permissions.length === 0,
  "permissions must remain empty"
);
assert(
  !Object.hasOwn(manifest, "host_permissions") ||
    manifest.host_permissions.length === 0,
  "host_permissions must remain empty"
);
assert(
  Array.isArray(manifest.content_scripts) && manifest.content_scripts.length === 1,
  "exactly one content script definition is required"
);

const [contentScript] = manifest.content_scripts;
assert(
  JSON.stringify(contentScript.matches) ===
    JSON.stringify(["https://www.geoguessr.com/*"]),
  "content script matches must remain limited to GeoGuessr"
);
assert(
  JSON.stringify(contentScript.js) === JSON.stringify(["content.js"]),
  "content script entry point must be content.js"
);
assert(
  contentScript.run_at === "document_start",
  "content script must run at document_start"
);

for (const path of Object.values(manifest.icons ?? {})) {
  assert(fs.existsSync(path), `Missing icon referenced by manifest: ${path}`);
  const icon = fs.readFileSync(path);
  assert(icon[25] === 6, `${path} must use RGBA PNG so its corners remain transparent`);
}

const source = fs.readFileSync("content.js", "utf8");
new vm.Script(source, { filename: "content.js" });
assert(
  !/\[placeholder(?:[\]=])/i.test(source),
  "chat input detection must not depend on a language-specific placeholder"
);

const forbiddenPatterns = [
  ["fetch", /\bfetch\s*\(/],
  ["XMLHttpRequest", /\bXMLHttpRequest\b/],
  ["WebSocket", /\bWebSocket\b/],
  ["sendBeacon", /\bsendBeacon\s*\(/],
  ["eval", /\beval\s*\(/],
  ["new Function", /\bnew\s+Function\s*\(/]
];

for (const [name, pattern] of forbiddenPatterns) {
  assert(!pattern.test(source), `content.js must not use ${name}`);
}

console.log(`Validation passed for version ${manifest.version}.`);
