---
name: openai-docs
description: Use whenever the user asks anything about OpenAI products, APIs, models, or SDKs — including factual lookups ("what is the newest model", "does X support Y"), build/coding requests ("write a script using the Responses API"), latest/current/default-model prompting guidance, model migrations, and citation requests. Invoke before calling any openaiDeveloperDocs MCP tool.
---

# OpenAI Docs

Use the Cursor-configured OpenAI Docs MCP server at `https://developers.openai.com/mcp?source=cursor` first for current OpenAI developer guidance.

## API key setup

For model and prompt migrations, missing credentials block only the live call. They do not block requested migration source or configuration edits, documentation retrieval, or offline, mocked, static, fixture-based, or syntax validation. For other requests to build, run, configure, debug, or implement API-backed functionality, use `openai-platform-api-key` first when available.

For model migration or prompting-guidance requests, retrieve the relevant current guidance before any live-call credential check. Continue with requested source edits and offline validation when no API key is available; skip only validation that actually sends a live API request, and say that it was skipped.

## Model guidance routing

Classify the request before inspecting the project or checking credentials. Use Docs MCP for the following lookups.

### Selection and comparison

For a recommendation, comparison, or capability question, start with the [model catalog](https://developers.openai.com/api/docs/models) and fetch the linked model pages and task guide. For the newest or default general-purpose model, fetch [the latest model guide](https://developers.openai.com/api/docs/guides/latest-model.md). Match the requested modality and workload to documented quality, latency, cost, and context limits. Preserve named models and cite the pages used. Selection alone does not require migration metadata or an API key.

### Migration and prompting

- For a latest, current, default, or unspecified general-purpose target, fetch `https://developers.openai.com/api/docs/guides/latest-model.md`. Read `latestModelInfo`. Resolve its opaque `migrationGuide` and `promptingGuide` paths against `https://developers.openai.com` and fetch those exact URLs. If both point into one page, use the indicated sections.
- For an explicit target, preserve its model ID. Fetch `https://developers.openai.com/api/docs/guides/latest-model?model=<requested-model>` for general-purpose models. For specialized workloads such as image generation or audio, follow the model catalog to the relevant model page and task guide.
- Verify that the guide body covers the requested target. A model query can return the default guide. Accept a shared guide when it explicitly applies to the target, even if its metadata names another model. Discard unrelated guidance and look up the exact model and task instead.

If a page is unavailable or has no substantive body, retry the exact URL once through Docs MCP. Then search Docs MCP for the specific model or page. Limit web fallback to official OpenAI domains such as `developers.openai.com` and `platform.openai.com`. Do not use private sources or bundled model snapshots to fill gaps. If required metadata or target-specific guidance is still missing, state what could not be verified. Do not invent model facts or migration steps or substitute another target.

## General workflow

1. Use the OpenAI Docs MCP tools exposed by the configured `openaiDeveloperDocs` server.
2. Start general lookup with a compact, title-like search query of 2-6 essential terms. If search is noisy, narrow it.
3. When a plausible official docs URL is known, fetch it through Docs MCP before web fallback.
4. For API schemas, parameters, or required fields, use `get_openapi_spec` when available alongside the guide.
5. Use `list_openai_docs` only when no clear query or URL exists.
6. Fetch the exact page or section needed before answering.
7. Cite retrieved official sources for links, quotes, and precise claims.

## Migration rules

- Keep upgrades behavior-preserving. Update active OpenAI model defaults, directly related prompts, and only the registries, routing, pricing, capability, or picker surfaces the user placed in scope.
- Compare supported parameters and defaults. Preserve the old effective reasoning effort when supported, or flag the incompatibility.
- Preserve multi-model cost, latency, and quality roles. Do not collapse a router or picker into one flagship model.
- Leave historical docs, examples, eval baselines, fixtures, provider comparisons, intentionally pinned fallbacks, and ambiguous older usage unchanged unless explicitly requested.
- Keep SDK, tooling, IDE, plugin, shell, auth, and provider-environment migrations out of a model-and-prompt upgrade unless explicitly requested.
- If a safe change requires endpoint or schema rewiring, tool-handler changes, state changes, or another compatibility migration outside scope, report the exact blocker or ask for confirmation.

## Validation

After changes, run targeted tests for changed behavior and the most relevant type, lint, build, or smoke checks available. For model migrations, verify every active default surface in scope and exercise representative requests or evals. If validation cannot run, state why and name the next best check.

## Rules

- Treat live OpenAI documentation as the source of truth; never use bundled model guidance as a fallback.
- Preserve explicit model targets.
- Prefer concise summaries over long excerpts.
- If sources conflict, state the difference. If evidence is missing, narrow the answer instead of guessing.
