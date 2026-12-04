---
title: "Overview"
description: "Point the OpenAI, Anthropic or Gemini SDK you already use at ExoticRouter by changing its base URL. Quickstart, API reference, SDK guides and tool setup."
head:
  - tag: title
    content: "API docs and quickstart | ExoticRouter Docs"
---

ExoticRouter speaks the OpenAI, Anthropic and Gemini APIs. Keep the SDK or the tool you already use, change its base URL, and every model in the catalogue is one id away.

## The base URL {#base}

One key works with all three. Each SDK sends it in the header it always has, and the gateway reads it there. See [Authentication](/docs/authentication/).

| SDK | Base URL | Models |
| --- | --- | --- |
| [OpenAI SDK](/docs/openai-sdk/) | `https://api.exoticrouter.com/v1` | Every model in the catalogue |
| [Anthropic SDK](/docs/anthropic-sdk/) | `https://api.exoticrouter.com` | The Claude models |
| [Gemini SDK](/docs/gemini-sdk/) | `https://api.exoticrouter.com` | The Gemini models |

## In these docs {#parts}

### [Quickstart](/docs/quickstart/)

A key, a base URL and a first request, in cURL, Python or TypeScript.

- [Quickstart](/docs/quickstart/)
- [Authentication](/docs/authentication/)
- [Models and ids](/docs/models/)

### [API reference](/docs/endpoints/)

Every path the gateway serves, in each lab's own format.

- [Endpoints](/docs/endpoints/)
- [Chat Completions](/docs/chat-completions/)
- [Messages](/docs/messages/)
- [Responses](/docs/responses/)
- [Gemini](/docs/gemini/)

### [SDKs](/docs/openai-sdk/)

The client you already use, with its base URL changed.

- [OpenAI SDK](/docs/openai-sdk/)
- [Anthropic SDK](/docs/anthropic-sdk/)
- [Gemini SDK](/docs/gemini-sdk/)

### [Images, video and voice](/docs/images/)

The models that make pictures, clips and speech, and the ones that listen.

- [Images](/docs/images/)
- [Videos](/docs/videos/)
- [Audio](/docs/audio/)
- [Embeddings](/docs/embeddings/)

### [Account and limits](/docs/billing/)

How a request is priced, how fast a key may go, and what an error means.

- [Billing and balance](/docs/billing/)
- [Rate limits](/docs/rate-limits/)
- [Errors](/docs/errors/)

### [Integrations](/docs/integrations/)

Setup for 83 coding agents, editors, frameworks and apps: if it takes a base URL and a key, it runs here.

## Set up your tool {#tools}

Each guide has the values to enter and where they go, checked against the tool's own documentation.

- [Claude Code](/docs/integrations/claude-code/)
- [Codex](/docs/integrations/openai-codex/)
- [OpenCode](/docs/integrations/opencode/)
- [Cline](/docs/integrations/cline/)
- [Gemini CLI](/docs/integrations/gemini-cli/)
- [Aider](/docs/integrations/aider/)
- [Continue](/docs/integrations/continue/)
- [Zed](/docs/integrations/zed/)
- [GitHub Copilot CLI](/docs/integrations/github-copilot/)
- [Open WebUI](/docs/integrations/open-webui/)
- [n8n](/docs/integrations/n8n/)
- [LangChain](/docs/integrations/langchain/)

[All 83 integrations](/docs/integrations/)
