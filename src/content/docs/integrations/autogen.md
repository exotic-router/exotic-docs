---
title: "AutoGen"
description: "Use AutoGen with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic API."
head:
  - tag: title
    content: "AutoGen setup: base URL and API key | ExoticRouter Docs"
---

Coordinates multiple agents through messages and tools. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in AutoGen.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL, OpenAI-compatible API | `https://api.exoticrouter.com/v1` |
| Base URL, Anthropic API | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## Where it goes in AutoGen {#where}

AutoGen's own documentation names the setting:

:::note
OpenAIChatCompletionClient(model=..., base_url=..., api_key=..., model_info={...})
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |

The setting is described in [AutoGen's own documentation](https://github.com/microsoft/autogen/blob/main/python/packages/autogen-ext/src/autogen_ext/models/openai/_openai_client.py).

## More frameworks and sdks {#more}

- [Vercel AI SDK](/integrations/vercel-ai-sdk/): Connects model providers, tools, structured output, and streaming UIs.
- [LangChain](/integrations/langchain/): Provides model integrations and abstractions for building agents.
- [OpenAI Agents SDK](/integrations/openai-agents-sdk/): Builds agents with tools, handoffs, guardrails, and tracing.
- [LangGraph](/integrations/langgraph/): Orchestrates stateful agent workflows as graphs.
- [LlamaIndex](/integrations/llamaindex/): Builds agents and retrieval applications over external data.
- [Claude Agent SDK](/integrations/claude-agent-sdk/): Builds applications around Claude's tool-using agent loop.
