---
title: "LobeHub"
description: "Use LobeHub with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic, Gemini API."
head:
  - tag: title
    content: "LobeHub setup: base URL and API key | ExoticRouter Docs"
---

Workspace for building and collaborating with AI agents. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in LobeHub.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL, OpenAI-compatible API | `https://api.exoticrouter.com/v1` |
| Base URL, Anthropic API | `https://api.exoticrouter.com` |
| Base URL, Gemini API | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## In LobeHub {#steps}

1. Open App Settings, then AI Providers, and select OpenAI. Turn the provider on.
2. Paste **Proxy URL**: `https://api.exoticrouter.com/v1`
3. Paste the key into the API key field. `sk-er-YOUR-KEY`
4. Press Check to test the connection.
5. Fetch the model list, or add a model by hand with this id. `anthropic/claude-opus-5-5`

## Then {#then}

If replies come back empty, check that the Proxy URL ends in /v1. Any id from the models page works when you add a model.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=lobehub) in the dashboard writes this for LobeHub with your key and the models that are live today filled in.
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |
| Gemini | The Gemini models |

The setting is described in [LobeHub's own documentation](https://lobehub.com/docs/usage/providers/openai).

## More chat apps {#more}

- [Open WebUI](/integrations/open-webui/): Self-hosted chat interface for connecting model backends.
- [SillyTavern](/integrations/sillytavern/)
- [LibreChat](/integrations/librechat/)
- [Cherry Studio](/integrations/cherry-studio/): Desktop client for chatting with multiple AI providers.
- [AnythingLLM](/integrations/anythingllm/)
- [Jan](/integrations/jan/)
