---
title: "Browser Use"
description: "在 Browser Use 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容 API。"
head:
  - tag: title
    content: "Browser Use 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

让智能体通过浏览器操作网站。用一个 Base URL 和一个密钥，把 Browser Use 接到 ExoticRouter：这里是要填的值，以及它们在 Browser Use 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 Browser Use 里填在哪里 {#where}

Browser Use 自己的文档里，这个设置叫：

:::note
把 ChatOpenAI(model, base_url=..., api_key=...) 作为 Agent 的 llm 传入
:::

## 它能用哪些模型 {#models}

Browser Use 使用 OpenAI API，模型库里的每个文本模型都支持：Claude、GPT、Gemini 等等，用各自的 ID 指定。

这个设置的说明见 [Browser Use 自己的文档](https://docs.browser-use.com/open-source/models)。

## 更多自动化 {#more}

- [n8n](/zh/integrations/n8n/)：用智能体和模型节点搭建自动化工作流。
- [Dify](/zh/integrations/dify/)：设计模型应用、检索系统和智能体工作流。
- [LiteLLM proxy](/zh/integrations/litellm/)：提供代理和 SDK，用来调用多家模型供应商。
- [Flowise](/zh/integrations/flowise/)：用可视化的方式搭建模型流水线和智能体工作流。
- [Langflow](/zh/integrations/langflow/)：用可视化编辑器组装模型和智能体工作流。
