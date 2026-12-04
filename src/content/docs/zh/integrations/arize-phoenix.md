---
title: "Arize Phoenix"
description: "在 Arize Phoenix 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容、Anthropic API。"
head:
  - tag: title
    content: "Arize Phoenix 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

追踪并评测用语言模型构建的应用。用一个 Base URL 和一个密钥，把 Arize Phoenix 接到 ExoticRouter：这里是要填的值，以及它们在 Arize Phoenix 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL（OpenAI 兼容 API） | `https://api.exoticrouter.com/v1` |
| Base URL（Anthropic API） | `https://api.exoticrouter.com` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 Arize Phoenix 里填在哪里 {#where}

Arize Phoenix 自己的文档里，这个设置叫：

:::note
Playground 的模型配置：Base URL（或者服务端环境变量 OPENAI_BASE_URL 配合 OPENAI_API_KEY）；要有自己的密钥和 Base URL 的命名供应商，在 Settings > Custom AI Providers 里添加
:::

## 它能用哪些模型 {#models}

| API | 模型 |
| --- | --- |
| OpenAI 兼容 | 模型库里的所有文本模型 |
| Anthropic | Claude 模型 |

这个设置的说明见 [Arize Phoenix 自己的文档](https://arize.com/docs/phoenix/prompt-engineering/how-to-prompts/configure-ai-providers)。

## 更多评测与追踪 {#more}

- [Langfuse](/zh/integrations/langfuse/)：为模型应用记录提示词、追踪和评测。
- [LangSmith](/zh/integrations/langsmith/)：追踪智能体的运行，评测模型应用的输出。
- [Promptfoo](/zh/integrations/promptfoo/)：用可重复的评测比较提示词和模型。
- [Braintrust](/zh/integrations/braintrust/)：为 AI 应用运行实验、评测和线上追踪。
- [Weave](/zh/integrations/weave/)：记录并评测模型应用的调用和输出。
- [MLflow](/zh/integrations/mlflow/)：管理模型实验、生成式 AI 的追踪和评测。
