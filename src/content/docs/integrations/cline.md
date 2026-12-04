---
title: "Cline"
description: "Use Cline with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic API."
head:
  - tag: title
    content: "Cline setup: base URL and API key | ExoticRouter Docs"
---

Reads and edits project files and runs developer tools through an agent. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Cline.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL, OpenAI-compatible API | `https://api.exoticrouter.com/v1` |
| Base URL, Anthropic API | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## In Cline {#steps}

1. Open Cline, press the gear icon and set the API provider.
2. Choose **API Provider**: `OpenAI Compatible`
3. Paste **Base URL**: `https://api.exoticrouter.com/v1`
4. Paste **API Key**: `sk-er-YOUR-KEY`
5. Paste **Model ID**: `anthropic/claude-opus-5-5`

## Then {#then}

Any model id from the models page works in the Model ID field.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=cline) in the dashboard writes this for Cline with your key and the models that are live today filled in.
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |

The setting is described in [Cline's own documentation](https://docs.cline.bot/provider-config/openai-compatible).

## More editors {#more}

- [Continue](/integrations/continue/): Runs configurable AI checks and coding workflows on repositories.
- [Zed](/integrations/zed/): Integrates coding agents and editing into a collaborative editor.
- [VS Code](/integrations/vs-code/)
- [JetBrains AI Assistant](/integrations/jetbrains-ai-assistant/): Adds code suggestions and AI chat to JetBrains IDEs.
- [TRAE](/integrations/trae/): AI development environment for planning and editing software.
