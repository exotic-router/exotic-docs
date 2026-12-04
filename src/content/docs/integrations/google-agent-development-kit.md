---
title: "Google Agent Development Kit"
description: "Use Google Agent Development Kit with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "Google Agent Development Kit setup: base URL and API key | ExoticRouter Docs"
---

Builds, evaluates, and deploys agents with Google's development toolkit. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Google Agent Development Kit.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## Where it goes in Google Agent Development Kit {#where}

Google Agent Development Kit's own documentation names the setting:

:::note
Go: openaimodel.ClientConfig{BaseURL, APIKey} or OPENAI_BASE_URL / OPENAI_API_KEY; Python: LiteLlm(model=..., api_base=..., api_key=...)
:::

## The models it can use {#models}

Google Agent Development Kit speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [Google Agent Development Kit's own documentation](https://adk.dev/agents/models/openai/).

## More frameworks and sdks {#more}

- [Vercel AI SDK](/integrations/vercel-ai-sdk/): Connects model providers, tools, structured output, and streaming UIs.
- [LangChain](/integrations/langchain/): Provides model integrations and abstractions for building agents.
- [OpenAI Agents SDK](/integrations/openai-agents-sdk/): Builds agents with tools, handoffs, guardrails, and tracing.
- [LangGraph](/integrations/langgraph/): Orchestrates stateful agent workflows as graphs.
- [LlamaIndex](/integrations/llamaindex/): Builds agents and retrieval applications over external data.
- [Claude Agent SDK](/integrations/claude-agent-sdk/): Builds applications around Claude's tool-using agent loop.
