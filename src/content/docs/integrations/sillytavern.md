---
title: "SillyTavern"
description: "Use SillyTavern with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "SillyTavern setup: base URL and API key | ExoticRouter Docs"
---

Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in SillyTavern.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## In SillyTavern {#steps}

1. Open API Connections, set the API to Chat Completion and choose Custom (OpenAI-compatible) as the Chat Completion Source.
2. Paste **Custom Endpoint (Base URL)**: `https://api.exoticrouter.com/v1`
3. Paste **Custom API Key**: `sk-er-YOUR-KEY`
4. Press Connect, then pick a model from Available Models, or type this id into the model box. `anthropic/claude-opus-5-5`
5. Press Test Message to check the link.

## Then {#then}

Do not add /chat/completions to the address. Any id from the models page works in the model box.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=sillytavern) in the dashboard writes this for SillyTavern with your key and the models that are live today filled in.
:::

## The models it can use {#models}

SillyTavern speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [SillyTavern's own documentation](https://docs.sillytavern.app/usage/api-connections/openai/).

## More chat apps {#more}

- [Open WebUI](/integrations/open-webui/): Self-hosted chat interface for connecting model backends.
- [LibreChat](/integrations/librechat/)
- [LobeHub](/integrations/lobehub/): Workspace for building and collaborating with AI agents.
- [Cherry Studio](/integrations/cherry-studio/): Desktop client for chatting with multiple AI providers.
- [AnythingLLM](/integrations/anythingllm/)
- [Jan](/integrations/jan/)
