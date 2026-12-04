---
title: "Claude Agent SDK"
description: "在 Claude Agent SDK 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。Anthropic API。"
head:
  - tag: title
    content: "Claude Agent SDK 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

围绕 Claude 会用工具的智能体循环构建应用。用一个 Base URL 和一个密钥，把 Claude Agent SDK 接到 ExoticRouter：这里是要填的值，以及它们在 Claude Agent SDK 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

## 在 Claude Agent SDK 里填在哪里 {#where}

Claude Agent SDK 自己的文档里，这个设置叫：

:::note
ANTHROPIC_BASE_URL + ANTHROPIC_AUTH_TOKEN（或 ANTHROPIC_API_KEY），设在环境变量里，或者通过 SDK 的 `env` 选项传入
:::

## 它能用哪些模型 {#models}

Claude Agent SDK 使用 Anthropic 自己的 API。Claude 模型原生支持，模型库里的其他文本模型经转换后也能用。

这个设置的说明见 [Claude Agent SDK 自己的文档](https://code.claude.com/docs/en/llm-gateway-connect)。

## 更多框架与 SDK {#more}

- [Vercel AI SDK](/zh/integrations/vercel-ai-sdk/)：连接模型供应商、工具、结构化输出和流式界面。
- [LangChain](/zh/integrations/langchain/)：提供模型集成和抽象，用来构建智能体。
- [OpenAI Agents SDK](/zh/integrations/openai-agents-sdk/)：构建带工具、交接、护栏和追踪的智能体。
- [LangGraph](/zh/integrations/langgraph/)：把有状态的智能体工作流编排成图。
- [LlamaIndex](/zh/integrations/llamaindex/)：基于外部数据构建智能体和检索应用。
- [Google Agent Development Kit](/zh/integrations/google-agent-development-kit/)：用 Google 的开发工具包构建、评测和部署智能体。
