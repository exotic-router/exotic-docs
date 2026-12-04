---
title: "Langflow"
description: "Use Langflow with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic API."
head:
  - tag: title
    content: "Langflow setup: base URL and API key | ExoticRouter Docs"
---

Uses a visual editor to assemble model and agent workflows. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Langflow.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL, OpenAI-compatible API | `https://api.exoticrouter.com/v1` |
| Base URL, Anthropic API | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## Where it goes in Langflow {#where}

Langflow's own documentation names the setting:

:::note
Settings > Model Providers > OpenAI Compatible: Base URL (OPENAI_COMPATIBLE_BASE_URL), API Key (OPENAI_COMPATIBLE_API_KEY)
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |

The setting is described in [Langflow's own documentation](https://docs.langflow.org/bundles-openai-compatible).

## More automation {#more}

- [n8n](/integrations/n8n/): Builds automation workflows with agents and model-powered nodes.
- [Dify](/integrations/dify/): Designs model applications, retrieval systems, and agent workflows.
- [LiteLLM proxy](/integrations/litellm/): Provides a proxy and SDK for calling multiple model providers.
- [Flowise](/integrations/flowise/): Builds model pipelines and agent workflows visually.
- [Browser Use](/integrations/browser-use/): Lets agents interact with websites through a browser.
