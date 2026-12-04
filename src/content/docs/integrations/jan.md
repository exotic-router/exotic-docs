---
title: "Jan"
description: "Use Jan with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "Jan setup: base URL and API key | ExoticRouter Docs"
---

Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Jan.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## In Jan {#steps}

1. Open Settings, then Model Providers, and press Add Provider.
2. Type **Provider name**: `ExoticRouter`
3. Choose **API format**: `OpenAI-compatible`
4. Paste **Base URL**: `https://api.exoticrouter.com/v1`
5. Paste **API key**: `sk-er-YOUR-KEY`
6. Press Create. If no models appear, press + in the Models section and type this id. `anthropic/claude-opus-5-5`

## Then {#then}

Jan cannot tell what a model supports, so switch on tools or vision by hand for each model that has them. Any id from the models page works.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=jan) in the dashboard writes this for Jan with your key and the models that are live today filled in.
:::

## The models it can use {#models}

Jan speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [Jan's own documentation](https://docs.jan.ai/desktop/remote-models/custom-endpoint).

## More chat apps {#more}

- [Open WebUI](/integrations/open-webui/): Self-hosted chat interface for connecting model backends.
- [SillyTavern](/integrations/sillytavern/)
- [LibreChat](/integrations/librechat/)
- [LobeHub](/integrations/lobehub/): Workspace for building and collaborating with AI agents.
- [Cherry Studio](/integrations/cherry-studio/): Desktop client for chatting with multiple AI providers.
- [AnythingLLM](/integrations/anythingllm/)
