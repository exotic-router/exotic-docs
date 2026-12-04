---
title: "Browser Use"
description: "Use Browser Use with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "Browser Use setup: base URL and API key | ExoticRouter Docs"
---

Lets agents interact with websites through a browser. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Browser Use.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## Where it goes in Browser Use {#where}

Browser Use's own documentation names the setting:

:::note
ChatOpenAI(model, base_url=..., api_key=...) passed as the Agent's llm
:::

## The models it can use {#models}

Browser Use speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [Browser Use's own documentation](https://docs.browser-use.com/open-source/models).

## More automation {#more}

- [n8n](/integrations/n8n/): Builds automation workflows with agents and model-powered nodes.
- [Dify](/integrations/dify/): Designs model applications, retrieval systems, and agent workflows.
- [LiteLLM proxy](/integrations/litellm/): Provides a proxy and SDK for calling multiple model providers.
- [Flowise](/integrations/flowise/): Builds model pipelines and agent workflows visually.
- [Langflow](/integrations/langflow/): Uses a visual editor to assemble model and agent workflows.
