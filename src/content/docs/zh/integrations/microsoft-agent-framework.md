---
title: "Microsoft Agent Framework"
description: "在 Microsoft Agent Framework 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容 API。"
head:
  - tag: title
    content: "Microsoft Agent Framework 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

构建单个智能体和多智能体工作流。用一个 Base URL 和一个密钥，把 Microsoft Agent Framework 接到 ExoticRouter：这里是要填的值，以及它们在 Microsoft Agent Framework 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 Microsoft Agent Framework 里填在哪里 {#where}

Microsoft Agent Framework 自己的文档里，这个设置叫：

:::note
Chat Completions 用 OpenAIChatCompletionClient(base_url=..., api_key=..., model=...)，Responses 用 OpenAIChatClient(...)；环境变量 OPENAI_BASE_URL
:::

## 它能用哪些模型 {#models}

Microsoft Agent Framework 使用 OpenAI API，模型库里的每个文本模型都支持：Claude、GPT、Gemini 等等，用各自的 ID 指定。

这个设置的说明见 [Microsoft Agent Framework 自己的文档](https://learn.microsoft.com/en-us/agent-framework/hosting/self-hosting/openai-endpoints)。

## 更多框架与 SDK {#more}

- [Vercel AI SDK](/zh/integrations/vercel-ai-sdk/)：连接模型供应商、工具、结构化输出和流式界面。
- [LangChain](/zh/integrations/langchain/)：提供模型集成和抽象，用来构建智能体。
- [OpenAI Agents SDK](/zh/integrations/openai-agents-sdk/)：构建带工具、交接、护栏和追踪的智能体。
- [LangGraph](/zh/integrations/langgraph/)：把有状态的智能体工作流编排成图。
- [LlamaIndex](/zh/integrations/llamaindex/)：基于外部数据构建智能体和检索应用。
- [Claude Agent SDK](/zh/integrations/claude-agent-sdk/)：围绕 Claude 会用工具的智能体循环构建应用。
