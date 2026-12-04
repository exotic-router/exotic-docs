---
title: "JetBrains AI Assistant"
description: "在 JetBrains AI Assistant 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容 API。"
head:
  - tag: title
    content: "JetBrains AI Assistant 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

为 JetBrains IDE 加上代码建议和 AI 聊天。用一个 Base URL 和一个密钥，把 JetBrains AI Assistant 接到 ExoticRouter：这里是要填的值，以及它们在 JetBrains AI Assistant 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 JetBrains AI Assistant 里 {#steps}

1. 打开 Settings，依次进入 Tools、AI Assistant、Providers & API keys。在 Third-party AI providers 一栏里设置供应商。
2. 选择 **Provider**：`OpenAI Compatible`
3. 粘贴 **URL**：`https://api.exoticrouter.com/v1`
4. 粘贴 **API Key**：`sk-er-YOUR-KEY`
5. 开启 **Tool calling**
6. 点击 Test Connection。测试通过后，打开下方的 Models Assignment。
7. 选择 **Core features**：`anthropic/claude-opus-5-5`
8. 选择 **Instant helpers**：`anthropic/claude-opus-5-5`
9. 点击 Apply。

## 然后 {#then}

打开 AI Chat，再打开模型选择器：这些模型单独列在一个分组里。模型页面上的任何模型 ID 都能用。

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=jetbrains-ai-assistant)页面会为 JetBrains AI Assistant 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

JetBrains AI Assistant 使用 OpenAI API，模型库里的每个文本模型都支持：Claude、GPT、Gemini 等等，用各自的 ID 指定。

这个设置的说明见 [JetBrains AI Assistant 自己的文档](https://www.jetbrains.com/help/ai-assistant/use-custom-models.html)。

## 更多编辑器 {#more}

- [Cline](/zh/integrations/cline/)：通过智能体读写项目文件、运行开发工具。
- [Continue](/zh/integrations/continue/)：在代码仓库上运行可配置的 AI 检查和编程工作流。
- [Zed](/zh/integrations/zed/)：把编程智能体和编辑功能集成在一个协作编辑器里。
- [VS Code](/zh/integrations/vs-code/)
- [TRAE](/zh/integrations/trae/)：AI 开发环境，用来规划和编写软件。
