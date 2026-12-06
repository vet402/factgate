import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

async function mustRead(relFromRoot) {
  return readFile(path.join(ROOT, relFromRoot), "utf8");
}

test("docs/devpost.md: audience before the link", async () => {
  const body = await mustRead("docs/devpost.md");
  assert.match(body, /Before your agent links to a site or pays it, FactGate checks three facts/);
  assert.match(body, /Anything FactGate cannot check keeps the answer at CAUTION or below, never ALLOW/);
});

test("index assistant: provider settings start closed, script can open", async () => {
  const page = await mustRead("site/index.html");
  assert.match(page, /id="agent-app"[^>]*data-settings-default-closed/);
  const assistant = page.slice(page.indexOf('id="assistant"'), page.indexOf('id="settings"'));
  assert.match(assistant, /<details[^>]*class="[^"]*ns-settings/);
  assert.doesNotMatch(assistant, /<details[^>]*\sopen[\s>]/);
  assert.match(assistant, /AI model settings/);
  assert.match(assistant, /data-ns-slot="settings"/);
});