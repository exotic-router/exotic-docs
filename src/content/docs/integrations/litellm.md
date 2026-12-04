---
title: "LiteLLM proxy"
description: "Use LiteLLM proxy with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic API."
head:
  - tag: title
    content: "LiteLLM proxy setup: base URL and API key | ExoticRouter Docs"
---

Provides a proxy and SDK for calling multiple model providers. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in LiteLLM proxy.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL, OpenAI-compatible API | `https://api.exoticrouter.com/v1` |
| Base URL, Anthropic API | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## In LiteLLM proxy {#steps}

1. Save the file below as config.yaml.
2. Set the key in the shell that runs the proxy: `export EXOTICROUTER_API_KEY=sk-er-YOUR-KEY`
3. Start the proxy: `litellm --config config.yaml`

## The config file {#config}

An example with a handful of models and a stand-in for the key. Put your own key where it says `sk-er-YOUR-KEY`.

```yaml title="config.yaml"
model_list:
  - model_name: anthropic/claude-fable-5-2
    litellm_params:
      model: openai/anthropic/claude-fable-5-2
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: anthropic/claude-haiku-5-5
    litellm_params:
      model: openai/anthropic/claude-haiku-5-5
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: anthropic/claude-opus-5
    litellm_params:
      model: openai/anthropic/claude-opus-5
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: anthropic/claude-opus-5-5
    litellm_params:
      model: openai/anthropic/claude-opus-5-5
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: anthropic/claude-sonnet-5
    litellm_params:
      model: openai/anthropic/claude-sonnet-5
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: anthropic/claude-sonnet-5-5
    litellm_params:
      model: openai/anthropic/claude-sonnet-5-5
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: openai/gpt-6.1-sol
    litellm_params:
      model: openai/openai/gpt-6.1-sol
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: openai/gpt-6.2-astra
    litellm_params:
      model: openai/openai/gpt-6.2-astra
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: openai/gpt-6.2-sol
    litellm_params:
      model: openai/openai/gpt-6.2-sol
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: 360/gpt-6.1-sol
    litellm_params:
      model: openai/360/gpt-6.1-sol
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
```

## Then {#then}

The proxy lists the same ids as the models page. Call it with its own master key, not with your ExoticRouter key.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=litellm) in the dashboard writes this for LiteLLM proxy with your key and the models that are live today filled in.
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |

The setting is described in [LiteLLM proxy's own documentation](https://docs.litellm.ai/docs/providers/openai_compatible).

## More automation {#more}

- [n8n](/integrations/n8n/): Builds automation workflows with agents and model-powered nodes.
- [Dify](/integrations/dify/): Designs model applications, retrieval systems, and agent workflows.
- [Flowise](/integrations/flowise/): Builds model pipelines and agent workflows visually.
- [Langflow](/integrations/langflow/): Uses a visual editor to assemble model and agent workflows.
- [Browser Use](/integrations/browser-use/): Lets agents interact with websites through a browser.
