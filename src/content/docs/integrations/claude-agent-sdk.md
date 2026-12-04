---
title: "Claude Agent SDK"
description: "Use Claude Agent SDK with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. Anthropic API."
head:
  - tag: title
    content: "Claude Agent SDK setup: base URL and API key | ExoticRouter Docs"
---

Builds applications around Claude's tool-using agent loop. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Claude Agent SDK.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

## Where it goes in Claude Agent SDK {#where}

Claude Agent SDK's own documentation names the setting:

:::note
ANTHROPIC_BASE_URL + ANTHROPIC_AUTH_TOKEN (or ANTHROPIC_API_KEY), set in the environment or through the SDK's `env` option
:::

## The models it can use {#models}

Claude Agent SDK speaks Anthropic's own API. Claude answers on it natively, every other text model in the catalogue through translation.

The setting is described in [Claude Agent SDK's own documentation](https://code.claude.com/docs/en/llm-gateway-connect).

## More frameworks and sdks {#more}

- [Vercel AI SDK](/integrations/vercel-ai-sdk/): Connects model providers, tools, structured output, and streaming UIs.
- [LangChain](/integrations/langchain/): Provides model integrations and abstractions for building agents.
- [OpenAI Agents SDK](/integrations/openai-agents-sdk/): Builds agents with tools, handoffs, guardrails, and tracing.
- [LangGraph](/integrations/langgraph/): Orchestrates stateful agent workflows as graphs.
- [LlamaIndex](/integrations/llamaindex/): Builds agents and retrieval applications over external data.
- [Google Agent Development Kit](/integrations/google-agent-development-kit/): Builds, evaluates, and deploys agents with Google's development toolkit.
