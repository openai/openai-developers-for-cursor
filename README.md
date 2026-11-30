# OpenAI Developers Plugin for Cursor

This plugin is the Cursor-facing bundle for OpenAI developer workflows. It pairs the public OpenAI Docs MCP server with Cursor-native skills so users can build AI applications, agents, and ChatGPT Apps from Cursor.

## What Is Included

- `.cursor-plugin/plugin.json` declares the `OpenAI Developers` Cursor plugin and logo.
- `mcp.json` configures the public OpenAI Docs MCP server.
- `skills/openai-docs/` routes OpenAI product, API, model, and SDK questions through live OpenAI documentation, including current-model metadata and explicit-model guidance.
- `skills/openai-platform-api-key/` guides local `OPENAI_API_KEY` setup for API-backed work.
- `skills/openai-api-troubleshooting/` classifies common runtime API failures and routes users to the right next step.
- `skills/agents-sdk/` helps plan and build Agents SDK applications.
- `skills/build-chatgpt-app/` helps design and implement ChatGPT Apps SDK projects.
- `skills/chatgpt-app-submission/` reviews ChatGPT apps and skills and prepares a local [plugin ZIP and review materials](https://developers.openai.com/plugins/deploy/submission).
- `assets/openai-platform.png` provides the plugin logo.

## Install

For Cursor Teams or Enterprise, import this repository through a team marketplace:

1. Open **Dashboard -> Settings -> Plugins** in Cursor.
2. Under **Team Marketplaces**, select **Add Marketplace**.
3. Select **Import from Repo** and enter `https://github.com/openai/openai-developers-for-cursor`.
4. Add the OpenAI Developers plugin, configure team access, and save the marketplace.
5. Install the plugin from the **Plugins** panel in Cursor.

On Enterprise plans, only admins can add team marketplaces. See Cursor's
[plugin installation documentation](https://cursor.com/docs/plugins#add-a-team-marketplace)
for details.

### Try it locally

If local plugin imports are allowed, [test the plugin locally](https://cursor.com/docs/plugins#test-plugins-locally) without a team marketplace. Clone this repository into Cursor's local plugin folder.

```bash
git clone https://github.com/openai/openai-developers-for-cursor.git ~/.cursor/plugins/local/openai-developers
```

Restart Cursor to load the plugin.

## Verify

After installation, ask Cursor Agent:

1. `what is the newest OpenAI model?`
2. `write a small Responses API example`
3. `help me set up OPENAI_API_KEY for this repo`
4. `Review this ChatGPT app for plugin directory submission without editing files.`

The docs questions should use the OpenAI Docs MCP server. API-backed work requires a locally configured `OPENAI_API_KEY`; this plugin cannot create or retrieve API keys automatically.

## Local Validation

```bash
npm test
```

## License

This project is licensed under the [Apache License 2.0](LICENSE).
