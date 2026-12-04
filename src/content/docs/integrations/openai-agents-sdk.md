---
title: "OpenAI Agents SDK"
description: "Use OpenAI Agents SDK with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "OpenAI Agents SDK setup: base URL and API key | ExoticRouter Docs"
---

Builds agents with tools, handoffs, guardrails, and tracing. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in OpenAI Agents SDK.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## A first request {#config}

An example with a handful of models and a stand-in for the key. Put your own key where it says `sk-er-YOUR-KEY`.

```python title="example.py"
import asyncio

from agents import Agent, OpenAIChatCompletionsModel, Runner, set_default_openai_client, set_tracing_disabled
from openai import AsyncOpenAI

client = AsyncOpenAI(base_url="https://api.exoticrouter.com/v1", api_key="sk-er-YOUR-KEY")
set_default_openai_client(client)
set_tracing_disabled(True)

agent = Agent(
    name="Assistant",
    instructions="Answer briefly.",
    model=OpenAIChatCompletionsModel(model="anthropic/claude-opus-5-5", openai_client=client),
)


async def main():
    result = await Runner.run(agent, "Hello")
    print(result.final_output)


asyncio.run(main())
```

## Then {#then}

Install openai-agents first. Tracing is off because it would send data to OpenAI's servers.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=openai-agents-sdk) in the dashboard writes this for OpenAI Agents SDK with your key and the models that are live today filled in.
:::

## The models it can use {#models}

OpenAI Agents SDK speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [OpenAI Agents SDK's own documentation](https://openai.github.io/openai-agents-python/models/).

## More frameworks and sdks {#more}

- [Vercel AI SDK](/integrations/vercel-ai-sdk/): Connects model providers, tools, structured output, and streaming UIs.
- [LangChain](/integrations/langchain/): Provides model integrations and abstractions for building agents.
- [LangGraph](/integrations/langgraph/): Orchestrates stateful agent workflows as graphs.
- [LlamaIndex](/integrations/llamaindex/): Builds agents and retrieval applications over external data.
- [Claude Agent SDK](/integrations/claude-agent-sdk/): Builds applications around Claude's tool-using agent loop.
- [Google Agent Development Kit](/integrations/google-agent-development-kit/): Builds, evaluates, and deploys agents with Google's development toolkit.
