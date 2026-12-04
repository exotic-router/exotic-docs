---
title: "AnythingLLM"
description: "Use AnythingLLM with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "AnythingLLM setup: base URL and API key | ExoticRouter Docs"
---

Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in AnythingLLM.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## In AnythingLLM {#steps}

1. Open the settings, go to the LLM preference page and choose Generic OpenAI as the provider.
2. Paste **Base URL**: `https://api.exoticrouter.com/v1`
3. Paste **API Key**: `sk-er-YOUR-KEY`
4. Choose or type this id as the chat model. `anthropic/claude-opus-5-5`
5. Type **Model context window**: `1000000`
6. Raise **Max Tokens**: `4096`

## Then {#then}

AnythingLLM does not read the context window or the output limit from the gateway, so set them yourself. If chat works but streaming does not, turn streaming off for the Generic OpenAI provider in its other configuration settings.

:::note
Signed in? [Setup](/dashboard/setup/?tool=anythingllm) in the dashboard writes this for AnythingLLM with your key and the models that are live today filled in.
:::

## The models it can use {#models}

AnythingLLM speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [AnythingLLM's own documentation](https://docs.anythingllm.com/setup/llm-configuration/cloud/openai-generic).

## More chat apps {#more}

- [Open WebUI](/docs/integrations/open-webui/): Self-hosted chat interface for connecting model backends.
- [SillyTavern](/docs/integrations/sillytavern/)
- [LibreChat](/docs/integrations/librechat/)
- [LobeHub](/docs/integrations/lobehub/): Workspace for building and collaborating with AI agents.
- [Cherry Studio](/docs/integrations/cherry-studio/): Desktop client for chatting with multiple AI providers.
- [Jan](/docs/integrations/jan/)
