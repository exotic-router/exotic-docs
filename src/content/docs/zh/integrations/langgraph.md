---
title: "LangGraph"
description: "在 LangGraph 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容、Anthropic、Gemini API。"
head:
  - tag: title
    content: "LangGraph 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

把有状态的智能体工作流编排成图。用一个 Base URL 和一个密钥，把 LangGraph 接到 ExoticRouter：这里是要填的值，以及它们在 LangGraph 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL（OpenAI 兼容 API） | `https://api.exoticrouter.com/v1` |
| Base URL（Anthropic API） | `https://api.exoticrouter.com` |
| Base URL（Gemini API） | `https://api.exoticrouter.com` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 LangGraph 里填在哪里 {#where}

LangGraph 自己的文档里，这个设置叫：

:::note
传入一个 LangChain 聊天模型，例如 init_chat_model(model=..., model_provider="openai", base_url=..., api_key=...)
:::

## 它能用哪些模型 {#models}

| API | 模型 |
| --- | --- |
| OpenAI 兼容 | 模型库里的所有文本模型 |
| Anthropic | Claude 模型 |
| Gemini | Gemini 模型 |

这个设置的说明见 [LangGraph 自己的文档](https://docs.langchain.com/oss/python/langchain/models)。

## 更多框架与 SDK {#more}

- [Vercel AI SDK](/zh/integrations/vercel-ai-sdk/)：连接模型供应商、工具、结构化输出和流式界面。
- [LangChain](/zh/integrations/langchain/)：提供模型集成和抽象，用来构建智能体。
- [OpenAI Agents SDK](/zh/integrations/openai-agents-sdk/)：构建带工具、交接、护栏和追踪的智能体。
- [LlamaIndex](/zh/integrations/llamaindex/)：基于外部数据构建智能体和检索应用。
- [Claude Agent SDK](/zh/integrations/claude-agent-sdk/)：围绕 Claude 会用工具的智能体循环构建应用。
- [Google Agent Development Kit](/zh/integrations/google-agent-development-kit/)：用 Google 的开发工具包构建、评测和部署智能体。
