---
title: "Cline"
description: "在 Cline 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容、Anthropic API。"
head:
  - tag: title
    content: "Cline 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

通过智能体读写项目文件、运行开发工具。用一个 Base URL 和一个密钥，把 Cline 接到 ExoticRouter：这里是要填的值，以及它们在 Cline 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL（OpenAI 兼容 API） | `https://api.exoticrouter.com/v1` |
| Base URL（Anthropic API） | `https://api.exoticrouter.com` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 Cline 里 {#steps}

1. 打开 Cline，点击齿轮图标，设置 API 供应商。
2. 选择 **API Provider**：`OpenAI Compatible`
3. 粘贴 **Base URL**：`https://api.exoticrouter.com/v1`
4. 粘贴 **API Key**：`sk-er-YOUR-KEY`
5. 粘贴 **Model ID**：`anthropic/claude-opus-5-5`

## 然后 {#then}

模型页面上的任何模型 ID 都可以填进 Model ID 一栏。

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=cline)页面会为 Cline 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

| API | 模型 |
| --- | --- |
| OpenAI 兼容 | 模型库里的所有文本模型 |
| Anthropic | Claude 模型 |

这个设置的说明见 [Cline 自己的文档](https://docs.cline.bot/provider-config/openai-compatible)。

## 更多编辑器 {#more}

- [Continue](/zh/integrations/continue/)：在代码仓库上运行可配置的 AI 检查和编程工作流。
- [Zed](/zh/integrations/zed/)：把编程智能体和编辑功能集成在一个协作编辑器里。
- [VS Code](/zh/integrations/vs-code/)
- [JetBrains AI Assistant](/zh/integrations/jetbrains-ai-assistant/)：为 JetBrains IDE 加上代码建议和 AI 聊天。
- [TRAE](/zh/integrations/trae/)：AI 开发环境，用来规划和编写软件。
