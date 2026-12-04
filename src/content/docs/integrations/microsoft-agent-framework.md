---
title: "Microsoft Agent Framework"
description: "Use Microsoft Agent Framework with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "Microsoft Agent Framework setup: base URL and API key | ExoticRouter Docs"
---

Builds individual agents and multi-agent workflows. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Microsoft Agent Framework.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## Where it goes in Microsoft Agent Framework {#where}

Microsoft Agent Framework's own documentation names the setting:

:::note
OpenAIChatCompletionClient(base_url=..., api_key=..., model=...) for Chat Completions, OpenAIChatClient(...) for Responses; env OPENAI_BASE_URL
:::

## The models it can use {#models}

Microsoft Agent Framework speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [Microsoft Agent Framework's own documentation](https://learn.microsoft.com/en-us/agent-framework/hosting/self-hosting/openai-endpoints).

## More frameworks and sdks {#more}

- [Vercel AI SDK](/integrations/vercel-ai-sdk/): Connects model providers, tools, structured output, and streaming UIs.
- [LangChain](/integrations/langchain/): Provides model integrations and abstractions for building agents.
- [OpenAI Agents SDK](/integrations/openai-agents-sdk/): Builds agents with tools, handoffs, guardrails, and tracing.
- [LangGraph](/integrations/langgraph/): Orchestrates stateful agent workflows as graphs.
- [LlamaIndex](/integrations/llamaindex/): Builds agents and retrieval applications over external data.
- [Claude Agent SDK](/integrations/claude-agent-sdk/): Builds applications around Claude's tool-using agent loop.
