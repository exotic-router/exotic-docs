---
title: "Google Agent Development Kit"
description: "在 Google Agent Development Kit 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容 API。"
head:
  - tag: title
    content: "Google Agent Development Kit 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

用 Google 的开发工具包构建、评测和部署智能体。用一个 Base URL 和一个密钥，把 Google Agent Development Kit 接到 ExoticRouter：这里是要填的值，以及它们在 Google Agent Development Kit 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 Google Agent Development Kit 里填在哪里 {#where}

Google Agent Development Kit 自己的文档里，这个设置叫：

:::note
Go：openaimodel.ClientConfig{BaseURL, APIKey}，或者 OPENAI_BASE_URL / OPENAI_API_KEY；Python：LiteLlm(model=..., api_base=..., api_key=...)
:::

## 它能用哪些模型 {#models}

Google Agent Development Kit 使用 OpenAI API，模型库里的每个文本模型都支持：Claude、GPT、Gemini 等等，用各自的 ID 指定。

这个设置的说明见 [Google Agent Development Kit 自己的文档](https://adk.dev/agents/models/openai/)。

## 更多框架与 SDK {#more}

- [Vercel AI SDK](/zh/integrations/vercel-ai-sdk/)：连接模型供应商、工具、结构化输出和流式界面。
- [LangChain](/zh/integrations/langchain/)：提供模型集成和抽象，用来构建智能体。
- [OpenAI Agents SDK](/zh/integrations/openai-agents-sdk/)：构建带工具、交接、护栏和追踪的智能体。
- [LangGraph](/zh/integrations/langgraph/)：把有状态的智能体工作流编排成图。
- [LlamaIndex](/zh/integrations/llamaindex/)：基于外部数据构建智能体和检索应用。
- [Claude Agent SDK](/zh/integrations/claude-agent-sdk/)：围绕 Claude 会用工具的智能体循环构建应用。
