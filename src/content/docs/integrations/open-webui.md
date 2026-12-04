---
title: "Open WebUI"
description: "Use Open WebUI with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "Open WebUI setup: base URL and API key | ExoticRouter Docs"
---

Self-hosted chat interface for connecting model backends. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Open WebUI.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## In Open WebUI {#steps}

1. Sign in as an admin, open Settings, then Connections, and press Add Connection under Manage OpenAI API Connections.
2. Paste **URL**: `https://api.exoticrouter.com/v1`
3. Paste **API Key**: `sk-er-YOUR-KEY`
4. Press Verify Connection next to the URL, then Save.

## Then {#then}

The models show up in the model picker after you save. If the list stays empty, type an id from the models page into Model IDs and press the plus icon.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=open-webui) in the dashboard writes this for Open WebUI with your key and the models that are live today filled in.
:::

## The models it can use {#models}

Open WebUI speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [Open WebUI's own documentation](https://docs.openwebui.com/getting-started/quick-start/connect-a-provider/starting-with-openai-compatible).

## More chat apps {#more}

- [SillyTavern](/integrations/sillytavern/)
- [LibreChat](/integrations/librechat/)
- [LobeHub](/integrations/lobehub/): Workspace for building and collaborating with AI agents.
- [Cherry Studio](/integrations/cherry-studio/): Desktop client for chatting with multiple AI providers.
- [AnythingLLM](/integrations/anythingllm/)
- [Jan](/integrations/jan/)
