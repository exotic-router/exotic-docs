---
title: "LangChain"
description: "Use LangChain with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic, Gemini API."
head:
  - tag: title
    content: "LangChain setup: base URL and API key | ExoticRouter Docs"
---

Provides model integrations and abstractions for building agents. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in LangChain.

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

```python title="example.py"
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="anthropic/claude-opus-5-5", base_url="https://api.exoticrouter.com/v1", api_key="sk-er-YOUR-KEY")

reply = llm.invoke("Hello")
print(reply.content)
```

## Then {#then}

Install langchain-openai first. Every model in the catalogue answers on this endpoint.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=langchain) in the dashboard writes this for LangChain with your key and the models that are live today filled in.
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |
| Gemini | The Gemini models |

The setting is described in [LangChain's own documentation](https://python.langchain.com/docs/integrations/chat/openai/).

## More frameworks and sdks {#more}

- [Vercel AI SDK](/integrations/vercel-ai-sdk/): Connects model providers, tools, structured output, and streaming UIs.
- [OpenAI Agents SDK](/integrations/openai-agents-sdk/): Builds agents with tools, handoffs, guardrails, and tracing.
- [LangGraph](/integrations/langgraph/): Orchestrates stateful agent workflows as graphs.
- [LlamaIndex](/integrations/llamaindex/): Builds agents and retrieval applications over external data.
- [Claude Agent SDK](/integrations/claude-agent-sdk/): Builds applications around Claude's tool-using agent loop.
- [Google Agent Development Kit](/integrations/google-agent-development-kit/): Builds, evaluates, and deploys agents with Google's development toolkit.
