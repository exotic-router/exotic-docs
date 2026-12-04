---
title: "Chatbox"
description: "Use Chatbox with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "Chatbox setup: base URL and API key | ExoticRouter Docs"
---

Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Chatbox.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## In Chatbox {#steps}

1. Open Settings, choose Model Provider, and press Add at the bottom.
2. Type the provider name. `ExoticRouter`
3. Choose **API type**: `OpenAI API compatible`
4. Paste **API Key**: `sk-er-YOUR-KEY`
5. Paste **API Host**: `https://api.exoticrouter.com`
6. Add a model and type this id. `anthropic/claude-opus-5-5`
7. Save, then press Check.

## Then {#then}

Leave the API path at its default, /v1/chat/completions. If your version shows the default as /chat/completions, put https://api.exoticrouter.com/v1 in API Host instead.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=chatbox) in the dashboard writes this for Chatbox with your key and the models that are live today filled in.
:::

## The models it can use {#models}

Chatbox speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [Chatbox's own documentation](https://docs.chatboxai.app/en/guides/providers).

## More chat apps {#more}

- [Open WebUI](/integrations/open-webui/): Self-hosted chat interface for connecting model backends.
- [SillyTavern](/integrations/sillytavern/)
- [LibreChat](/integrations/librechat/)
- [LobeHub](/integrations/lobehub/): Workspace for building and collaborating with AI agents.
- [Cherry Studio](/integrations/cherry-studio/): Desktop client for chatting with multiple AI providers.
- [AnythingLLM](/integrations/anythingllm/)
