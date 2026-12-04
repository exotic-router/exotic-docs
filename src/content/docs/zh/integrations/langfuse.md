---
title: "Langfuse"
description: "在 Langfuse 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容 API。"
head:
  - tag: title
    content: "Langfuse 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

为模型应用记录提示词、追踪和评测。用一个 Base URL 和一个密钥，把 Langfuse 接到 ExoticRouter：这里是要填的值，以及它们在 Langfuse 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 Langfuse 里填在哪里 {#where}

Langfuse 自己的文档里，这个设置叫：

:::note
Project Settings > LLM Connections > Add new LLM API key > provider OpenAI > Advanced Settings > Base URL, custom model names
:::

## 它能用哪些模型 {#models}

Langfuse 使用 OpenAI API，模型库里的每个文本模型都支持：Claude、GPT、Gemini 等等，用各自的 ID 指定。

这个设置的说明见 [Langfuse 自己的文档](https://langfuse.com/docs/administration/llm-connection)。

## 更多评测与追踪 {#more}

- [LangSmith](/zh/integrations/langsmith/)：追踪智能体的运行，评测模型应用的输出。
- [Promptfoo](/zh/integrations/promptfoo/)：用可重复的评测比较提示词和模型。
- [Braintrust](/zh/integrations/braintrust/)：为 AI 应用运行实验、评测和线上追踪。
- [Arize Phoenix](/zh/integrations/arize-phoenix/)：追踪并评测用语言模型构建的应用。
- [Weave](/zh/integrations/weave/)：记录并评测模型应用的调用和输出。
- [MLflow](/zh/integrations/mlflow/)：管理模型实验、生成式 AI 的追踪和评测。
