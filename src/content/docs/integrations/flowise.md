---
title: "Flowise"
description: "Use Flowise with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "Flowise setup: base URL and API key | ExoticRouter Docs"
---

Builds model pipelines and agent workflows visually. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Flowise.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## Where it goes in Flowise {#where}

Flowise's own documentation names the setting:

:::note
ChatOpenAI node > Additional Parameters > Base Path (ChatOpenAI Custom node for a free-form model name)
:::

## The models it can use {#models}

Flowise speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [Flowise's own documentation](https://docs.flowiseai.com/integrations/langchain/chat-models/azure-chatopenai).

## More automation {#more}

- [n8n](/integrations/n8n/): Builds automation workflows with agents and model-powered nodes.
- [Dify](/integrations/dify/): Designs model applications, retrieval systems, and agent workflows.
- [LiteLLM proxy](/integrations/litellm/): Provides a proxy and SDK for calling multiple model providers.
- [Langflow](/integrations/langflow/): Uses a visual editor to assemble model and agent workflows.
- [Browser Use](/integrations/browser-use/): Lets agents interact with websites through a browser.
