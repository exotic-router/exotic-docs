---
title: "LobeHub"
description: "在 LobeHub 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容、Anthropic、Gemini API。"
head:
  - tag: title
    content: "LobeHub 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

构建 AI 智能体并与之协作的工作空间。用一个 Base URL 和一个密钥，把 LobeHub 接到 ExoticRouter：这里是要填的值，以及它们在 LobeHub 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL（OpenAI 兼容 API） | `https://api.exoticrouter.com/v1` |
| Base URL（Anthropic API） | `https://api.exoticrouter.com` |
| Base URL（Gemini API） | `https://api.exoticrouter.com` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 LobeHub 里 {#steps}

1. 打开 App Settings，进入 AI Providers，选择 OpenAI，并启用这个供应商。
2. 粘贴 **Proxy URL**：`https://api.exoticrouter.com/v1`
3. 把密钥粘贴到 API key 一栏：`sk-er-YOUR-KEY`
4. 点击 Check 测试连接。
5. 拉取模型列表，或者用这个 ID 手动添加模型：`anthropic/claude-opus-5-5`

## 然后 {#then}

如果回复是空的，检查 Proxy URL 是否以 /v1 结尾。添加模型时，模型页面上的任何 ID 都能用。

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=lobehub)页面会为 LobeHub 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

| API | 模型 |
| --- | --- |
| OpenAI 兼容 | 模型库里的所有文本模型 |
| Anthropic | Claude 模型 |
| Gemini | Gemini 模型 |

这个设置的说明见 [LobeHub 自己的文档](https://lobehub.com/docs/usage/providers/openai)。

## 更多聊天应用 {#more}

- [Open WebUI](/zh/integrations/open-webui/)：自托管的聊天界面，可以接入各种模型后端。
- [SillyTavern](/zh/integrations/sillytavern/)
- [LibreChat](/zh/integrations/librechat/)
- [Cherry Studio](/zh/integrations/cherry-studio/)：桌面客户端，可以和多家 AI 供应商的模型聊天。
- [AnythingLLM](/zh/integrations/anythingllm/)
- [Jan](/zh/integrations/jan/)
