---
title: "JetBrains AI Assistant"
description: "Use JetBrains AI Assistant with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "JetBrains AI Assistant setup: base URL and API key | ExoticRouter Docs"
---

Adds code suggestions and AI chat to JetBrains IDEs. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in JetBrains AI Assistant.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## In JetBrains AI Assistant {#steps}

1. Open Settings, then Tools, then AI Assistant, then Providers & API keys. In the Third-party AI providers section, set the provider.
2. Choose **Provider**: `OpenAI Compatible`
3. Paste **URL**: `https://api.exoticrouter.com/v1`
4. Paste **API Key**: `sk-er-YOUR-KEY`
5. Turn on **Tool calling**
6. Click Test Connection. When it passes, open Models Assignment below.
7. Choose **Core features**: `anthropic/claude-opus-5-5`
8. Choose **Instant helpers**: `anthropic/claude-opus-5-5`
9. Click Apply.

## Then {#then}

Open AI Chat and the model selector: the models are listed in a section of their own. Any model id from the models page works.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=jetbrains-ai-assistant) in the dashboard writes this for JetBrains AI Assistant with your key and the models that are live today filled in.
:::

## The models it can use {#models}

JetBrains AI Assistant speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [JetBrains AI Assistant's own documentation](https://www.jetbrains.com/help/ai-assistant/use-custom-models.html).

## More editors {#more}

- [Cline](/integrations/cline/): Reads and edits project files and runs developer tools through an agent.
- [Continue](/integrations/continue/): Runs configurable AI checks and coding workflows on repositories.
- [Zed](/integrations/zed/): Integrates coding agents and editing into a collaborative editor.
- [VS Code](/integrations/vs-code/)
- [TRAE](/integrations/trae/): AI development environment for planning and editing software.
