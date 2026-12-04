---
title: "n8n"
description: "在 n8n 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容、Anthropic、Gemini API。"
head:
  - tag: title
    content: "n8n 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

用智能体和模型节点搭建自动化工作流。用一个 Base URL 和一个密钥，把 n8n 接到 ExoticRouter：这里是要填的值，以及它们在 n8n 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL（OpenAI 兼容 API） | `https://api.exoticrouter.com/v1` |
| Base URL（Anthropic API） | `https://api.exoticrouter.com` |
| Base URL（Gemini API） | `https://api.exoticrouter.com` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 n8n 里 {#steps}

1. 打开 Credentials，点击 New，选择 OpenAI。
2. 粘贴 **API Key**：`sk-er-YOUR-KEY`
3. 粘贴 **Base URL**：`https://api.exoticrouter.com/v1`
4. 保存凭证。它会通过列出模型来自动测试。
5. 在工作流里添加一个 OpenAI Chat Model 节点，选用这个凭证，然后选择或输入这个模型 ID：`anthropic/claude-opus-5-5`
6. 在节点的选项里关闭 Use Responses API。

## 然后 {#then}

网关在这里提供的是 Chat Completions，所以 Use Responses API 必须保持关闭。工具调用和 JSON 模式能不能用，取决于你选的模型。

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=n8n)页面会为 n8n 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

| API | 模型 |
| --- | --- |
| OpenAI 兼容 | 模型库里的所有文本模型 |
| Anthropic | Claude 模型 |
| Gemini | Gemini 模型 |

这个设置的说明见 [n8n 自己的文档](https://docs.n8n.io/integrations/builtin/credentials/openai/)。

## 更多自动化 {#more}

- [Dify](/zh/integrations/dify/)：设计模型应用、检索系统和智能体工作流。
- [LiteLLM proxy](/zh/integrations/litellm/)：提供代理和 SDK，用来调用多家模型供应商。
- [Flowise](/zh/integrations/flowise/)：用可视化的方式搭建模型流水线和智能体工作流。
- [Langflow](/zh/integrations/langflow/)：用可视化编辑器组装模型和智能体工作流。
- [Browser Use](/zh/integrations/browser-use/)：让智能体通过浏览器操作网站。
