import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function read(relativePath) {
  return fs.readFileSync(path.join(repoRoot, relativePath), "utf8");
}

test("docs skill strongly routes OpenAI questions through Docs MCP", () => {
  const skill = read("skills/openai-docs/SKILL.md");

  assert.match(skill, /OpenAI products, APIs, models, or SDKs/i);
  assert.match(skill, /newest model/i);
  assert.match(skill, /Responses API/i);
  assert.match(skill, /https:\/\/developers\.openai\.com\/mcp/);
  assert.match(skill, /openaiDeveloperDocs/);
  assert.match(skill, /official OpenAI domains/i);
  assert.ok(skill.includes("https://developers.openai.com/api/docs/models"));
});

test("API key skill uses guided local setup only", () => {
  const skill = read("skills/openai-platform-api-key/SKILL.md");

  assert.match(skill, /OPENAI_API_KEY/);
  assert.match(skill, /sk-proj/);
  assert.match(skill, /provider-unspecified AI app/i);
  assert.match(skill, /requests phrased only as "using AI"/i);
  assert.match(skill, /credential gate/i);
  assert.match(skill, /Do not gate model or prompt migrations/i);
  assert.match(skill, /\.env\.local/);
  assert.match(skill, /reuse an existing key/i);
  assert.match(
    skill,
    /if no usable key exists, ask whether they want to create one manually before building the rest of the app/i,
  );
  assert.match(skill, /After sending the credential decision message, stop until the user answers/i);
  assert.match(skill, /do not create directories, scaffold files, draft implementation plans/i);
  assert.match(
    skill,
    /https:\/\/platform\.openai\.com\/settings\/organization\/api-keys/,
  );
  assert.match(skill, /verify/i);
  assert.doesNotMatch(skill, /create_encrypted_openai_api_key/);
  assert.match(skill, /Never claim .* mint or retrieve keys automatically/i);
  assert.match(skill, /Never inspect credentials with commands that can print secret values/i);
});

test("troubleshooting skill classifies concrete OpenAI API failures", () => {
  const skill = read("skills/openai-api-troubleshooting/SKILL.md");

  assert.match(skill, /blocked access to api\.openai\.com/i);
  assert.match(skill, /401 invalid_api_key/i);
  assert.match(skill, /429 insufficient_quota/i);
  assert.match(skill, /429 rate_limit_exceeded/i);
  assert.match(skill, /403 model_not_found/i);
  assert.match(skill, /billing/);
  assert.match(skill, /limits/);
  assert.match(skill, /do not stop at generic "create a fresh key" advice/i);
});

test("ChatGPT Apps submission skill prepares a plugin ZIP", () => {
  const skill = read("skills/chatgpt-app-submission/SKILL.md");

  assert.match(skill, /plugin ZIP/i);
  assert.match(skill, /five positive and three negative/i);
  assert.match(skill, /each positive and negative case, put the exact request .* in both `description` and `prompt`/i);
  assert.match(skill, /each positive and negative case, copy `user_prompt` verbatim into both `description` and `prompt`/i);
  assert.ok(skill.includes('extensions["com.openai"].publication.release_notes'));
  assert.match(skill, /readOnlyHint/);
  assert.match(skill, /openWorldHint.*read-only web search/i);
  assert.match(skill, /destructiveHint/);
  assert.match(skill, /structuredContent.*outputSchema/i);
  assert.match(skill, /Sensitive data solicitation/i);
});

test("implementation skills defer to the credential gate before API-backed work", () => {
  const files = [
    "skills/agents-sdk/SKILL.md",
    "skills/build-chatgpt-app/SKILL.md",
  ];

  for (const relativePath of files) {
    const skill = read(relativePath);
    assert.match(skill, /openai-platform-api-key/);
    assert.match(skill, /before/i);
  }
});

test("Cursor package does not leak Claude or Codex-specific language", () => {
  const files = [
    "skills/openai-docs/SKILL.md",
    "skills/openai-platform-api-key/SKILL.md",
    "skills/openai-api-troubleshooting/SKILL.md",
    "skills/agents-sdk/SKILL.md",
    "skills/build-chatgpt-app/SKILL.md",
    "skills/chatgpt-app-submission/SKILL.md",
  ];

  for (const relativePath of files) {
    const contents = read(relativePath);
    assert.doesNotMatch(contents, /Claude Code|Codex/);
  }
});
