---
title: "n8n"
description: "Use n8n with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic, Gemini API."
head:
  - tag: title
    content: "n8n setup: base URL and API key | ExoticRouter Docs"
---

Builds automation workflows with agents and model-powered nodes. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in n8n.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL, OpenAI-compatible API | `https://api.exoticrouter.com/v1` |
| Base URL, Anthropic API | `https://api.exoticrouter.com` |
| Base URL, Gemini API | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## In n8n {#steps}

1. Open Credentials, press New and choose OpenAI.
2. Paste **API Key**: `sk-er-YOUR-KEY`
3. Paste **Base URL**: `https://api.exoticrouter.com/v1`
4. Save the credential. It tests itself by listing the models.
5. In a workflow, add an OpenAI Chat Model node, pick this credential, and choose or type this model id. `anthropic/claude-opus-5-5`
6. In the node's options, turn off Use Responses API.

## Then {#then}

The gateway answers Chat Completions, so Use Responses API must stay off. Tool calls and JSON mode depend on the model you pick.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=n8n) in the dashboard writes this for n8n with your key and the models that are live today filled in.
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |
| Gemini | The Gemini models |

The setting is described in [n8n's own documentation](https://docs.n8n.io/integrations/builtin/credentials/openai/).

## More automation {#more}

- [Dify](/integrations/dify/): Designs model applications, retrieval systems, and agent workflows.
- [LiteLLM proxy](/integrations/litellm/): Provides a proxy and SDK for calling multiple model providers.
- [Flowise](/integrations/flowise/): Builds model pipelines and agent workflows visually.
- [Langflow](/integrations/langflow/): Uses a visual editor to assemble model and agent workflows.
- [Browser Use](/integrations/browser-use/): Lets agents interact with websites through a browser.
