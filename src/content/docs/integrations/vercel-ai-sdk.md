---
title: "Vercel AI SDK"
description: "Use Vercel AI SDK with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic, Gemini API."
head:
  - tag: title
    content: "Vercel AI SDK setup: base URL and API key | ExoticRouter Docs"
---

Connects model providers, tools, structured output, and streaming UIs. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Vercel AI SDK.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL, OpenAI-compatible API | `https://api.exoticrouter.com/v1` |
| Base URL, Anthropic API | `https://api.exoticrouter.com` |
| Base URL, Gemini API | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## A first request {#config}

An example with a handful of models and a stand-in for the key. Put your own key where it says `sk-er-YOUR-KEY`.

```ts title="example.mjs"
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { generateText } from "ai";

const exoticrouter = createOpenAICompatible({
  name: "exoticrouter",
  baseURL: "https://api.exoticrouter.com/v1",
  apiKey: "sk-er-YOUR-KEY",
});

const { text } = await generateText({
  model: exoticrouter("anthropic/claude-opus-5-5"),
  prompt: "Hello",
});
console.log(text);
```

## Then {#then}

Install ai and @ai-sdk/openai-compatible first. Every model in the catalogue answers on this endpoint.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=vercel-ai-sdk) in the dashboard writes this for Vercel AI SDK with your key and the models that are live today filled in.
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |
| Gemini | The Gemini models |

The setting is described in [Vercel AI SDK's own documentation](https://ai-sdk.dev/providers/openai-compatible-providers).

## More frameworks and sdks {#more}

- [LangChain](/integrations/langchain/): Provides model integrations and abstractions for building agents.
- [OpenAI Agents SDK](/integrations/openai-agents-sdk/): Builds agents with tools, handoffs, guardrails, and tracing.
- [LangGraph](/integrations/langgraph/): Orchestrates stateful agent workflows as graphs.
- [LlamaIndex](/integrations/llamaindex/): Builds agents and retrieval applications over external data.
- [Claude Agent SDK](/integrations/claude-agent-sdk/): Builds applications around Claude's tool-using agent loop.
- [Google Agent Development Kit](/integrations/google-agent-development-kit/): Builds, evaluates, and deploys agents with Google's development toolkit.
