---
title: "概览"
description: "把你在用的 OpenAI、Anthropic 或 Gemini SDK 指向 ExoticRouter，只需修改 Base URL。快速开始、API 参考、SDK 指南与工具设置。"
head:
  - tag: title
    content: "API 文档与快速开始 | ExoticRouter 文档"
---

ExoticRouter 原生支持 OpenAI、Anthropic 和 Gemini 的 API。继续用你手上的 SDK 或工具，改一个 Base URL，模型库里的每个模型就只差一个 ID。

## Base URL {#base}

同一个密钥，三种 SDK 都能用。每个 SDK 照旧把它放在自己的请求头里，网关就从那里读取。见[身份验证](/docs/zh/authentication/)。

| SDK | Base URL | 模型 |
| --- | --- | --- |
| [OpenAI SDK](/docs/zh/openai-sdk/) | `https://api.exoticrouter.com/v1` | 模型库里的所有模型 |
| [Anthropic SDK](/docs/zh/anthropic-sdk/) | `https://api.exoticrouter.com` | Claude 模型 |
| [Gemini SDK](/docs/zh/gemini-sdk/) | `https://api.exoticrouter.com` | Gemini 模型 |

## 文档内容 {#parts}

### [快速开始](/docs/zh/quickstart/)

一个密钥、一个 Base URL，用 cURL、Python 或 TypeScript 发出第一个请求。

- [快速开始](/docs/zh/quickstart/)
- [身份验证](/docs/zh/authentication/)
- [模型与 ID](/docs/zh/models/)

### [API 参考](/docs/zh/endpoints/)

网关提供的全部路径，各家厂商自己的格式。

- [接口](/docs/zh/endpoints/)
- [Chat Completions](/docs/zh/chat-completions/)
- [Messages](/docs/zh/messages/)
- [Responses](/docs/zh/responses/)
- [Gemini](/docs/zh/gemini/)

### [SDK](/docs/zh/openai-sdk/)

继续用你手上的客户端，只改 Base URL。

- [OpenAI SDK](/docs/zh/openai-sdk/)
- [Anthropic SDK](/docs/zh/anthropic-sdk/)
- [Gemini SDK](/docs/zh/gemini-sdk/)

### [图像、视频与语音](/docs/zh/images/)

生成图像、视频和语音的模型，以及能听懂语音的模型。

- [图像](/docs/zh/images/)
- [视频](/docs/zh/videos/)
- [语音](/docs/zh/audio/)
- [向量嵌入](/docs/zh/embeddings/)

### [账号与限制](/docs/zh/billing/)

请求如何计价，密钥能跑多快，错误代表什么。

- [计费与余额](/docs/zh/billing/)
- [速率限制](/docs/zh/rate-limits/)
- [错误](/docs/zh/errors/)

### [集成](/docs/zh/integrations/)

83 个编程智能体、编辑器、框架和应用的设置方法：只要能填 Base URL 和密钥，就能用。

## 设置你的工具 {#tools}

每篇指南都写明要填的值和填在哪里，并对照过工具自己的文档。

- [Claude Code](/docs/zh/integrations/claude-code/)
- [Codex](/docs/zh/integrations/openai-codex/)
- [OpenCode](/docs/zh/integrations/opencode/)
- [Cline](/docs/zh/integrations/cline/)
- [Gemini CLI](/docs/zh/integrations/gemini-cli/)
- [Aider](/docs/zh/integrations/aider/)
- [Continue](/docs/zh/integrations/continue/)
- [Zed](/docs/zh/integrations/zed/)
- [GitHub Copilot CLI](/docs/zh/integrations/github-copilot/)
- [Open WebUI](/docs/zh/integrations/open-webui/)
- [n8n](/docs/zh/integrations/n8n/)
- [LangChain](/docs/zh/integrations/langchain/)

[全部 83 个集成](/docs/zh/integrations/)
