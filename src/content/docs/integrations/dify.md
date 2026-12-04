---
title: "Dify"
description: "Use Dify with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic, Gemini API."
head:
  - tag: title
    content: "Dify setup: base URL and API key | ExoticRouter Docs"
---

Designs model applications, retrieval systems, and agent workflows. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Dify.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL, OpenAI-compatible API | `https://api.exoticrouter.com/v1` |
| Base URL, Anthropic API | `https://api.exoticrouter.com` |
| Base URL, Gemini API | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## In Dify {#steps}

1. Open Integrations, then Model Provider, and install the OpenAI-API-compatible plugin. On its card press Add Model and set the type to LLM.
2. Type **Model Name**: `anthropic/claude-opus-5-5`
3. Paste **API Key**: `sk-er-YOUR-KEY`
4. Paste **API Base URL**: `https://api.exoticrouter.com/v1`
5. Choose **Completion mode**: `Chat`
6. Type **Model context size**: `1000000`

## Then {#then}

Dify does not list models by itself, so add each one you want in the same way. Any id from the models page works as the Model Name.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=dify) in the dashboard writes this for Dify with your key and the models that are live today filled in.
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |
| Gemini | The Gemini models |

The setting is described in [Dify's own documentation](https://docs.dify.ai/en/use-dify/workspace/model-providers).

## More automation {#more}

- [n8n](/integrations/n8n/): Builds automation workflows with agents and model-powered nodes.
- [LiteLLM proxy](/integrations/litellm/): Provides a proxy and SDK for calling multiple model providers.
- [Flowise](/integrations/flowise/): Builds model pipelines and agent workflows visually.
- [Langflow](/integrations/langflow/): Uses a visual editor to assemble model and agent workflows.
- [Browser Use](/integrations/browser-use/): Lets agents interact with websites through a browser.
