---
title: "Overview"
description: "Point the OpenAI, Anthropic or Gemini SDK you already use at ExoticRouter by changing its base URL. Quickstart, API reference, SDK guides and tool setup."
head:
  - tag: title
    content: "API docs and quickstart | ExoticRouter Docs"
---

ExoticRouter speaks the OpenAI, Anthropic and Gemini APIs. Keep the SDK or the tool you already use, change its base URL, and every model in the catalogue is one id away.

## The base URL {#base}

One key works with all three. Each SDK sends it in the header it always has, and the gateway reads it there. See [Authentication](/authentication/).

| SDK | Base URL | Models |
| --- | --- | --- |
| [OpenAI SDK](/openai-sdk/) | `https://api.exoticrouter.com/v1` | Every model in the catalogue |
| [Anthropic SDK](/anthropic-sdk/) | `https://api.exoticrouter.com` | The Claude models |
| [Gemini SDK](/gemini-sdk/) | `https://api.exoticrouter.com` | The Gemini models |

## In these docs {#parts}

### [Quickstart](/quickstart/)

A key, a base URL and a first request, in cURL, Python or TypeScript.

- [Quickstart](/quickstart/)
- [Authentication](/authentication/)
- [Models and ids](/models/)

### [API reference](/endpoints/)

Every path the gateway serves, in each lab's own format.

- [Endpoints](/endpoints/)
- [Chat Completions](/chat-completions/)
- [Messages](/messages/)
- [Responses](/responses/)
- [Gemini](/gemini/)

### [SDKs](/openai-sdk/)

The client you already use, with its base URL changed.

- [OpenAI SDK](/openai-sdk/)
- [Anthropic SDK](/anthropic-sdk/)
- [Gemini SDK](/gemini-sdk/)

### [Images, video and voice](/images/)

The models that make pictures, clips and speech, and the ones that listen.

- [Images](/images/)
- [Videos](/videos/)
- [Audio](/audio/)
- [Embeddings](/embeddings/)

### [Account and limits](/billing/)

How a request is priced, how fast a key may go, and what an error means.

- [Billing and balance](/billing/)
- [Rate limits](/rate-limits/)
- [Errors](/errors/)

### [Integrations](/integrations/)

Setup for 83 coding agents, editors, frameworks and apps: if it takes a base URL and a key, it runs here.

## Set up your tool {#tools}

Each guide has the values to enter and where they go, checked against the tool's own documentation.

- [Claude Code](/integrations/claude-code/)
- [Codex](/integrations/openai-codex/)
- [OpenCode](/integrations/opencode/)
- [Cline](/integrations/cline/)
- [Gemini CLI](/integrations/gemini-cli/)
- [Aider](/integrations/aider/)
- [Continue](/integrations/continue/)
- [Zed](/integrations/zed/)
- [GitHub Copilot CLI](/integrations/github-copilot/)
- [Open WebUI](/integrations/open-webui/)
- [n8n](/integrations/n8n/)
- [LangChain](/integrations/langchain/)

[All 83 integrations](/integrations/)
