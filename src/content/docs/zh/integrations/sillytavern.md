---
title: "SillyTavern"
description: "在 SillyTavern 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容 API。"
head:
  - tag: title
    content: "SillyTavern 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

用一个 Base URL 和一个密钥，把 SillyTavern 接到 ExoticRouter：这里是要填的值，以及它们在 SillyTavern 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 SillyTavern 里 {#steps}

1. 打开 API Connections，把 API 设为 Chat Completion，Chat Completion Source 选择 Custom (OpenAI-compatible)。
2. 粘贴 **Custom Endpoint (Base URL)**：`https://api.exoticrouter.com/v1`
3. 粘贴 **Custom API Key**：`sk-er-YOUR-KEY`
4. 点击 Connect，然后在 Available Models 里选一个模型，或者在模型输入框里填这个 ID：`anthropic/claude-opus-5-5`
5. 点击 Test Message，检查连接是否正常。

## 然后 {#then}

不要在地址后面加 /chat/completions。模型页面上的任何 ID 都可以填进模型输入框。

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=sillytavern)页面会为 SillyTavern 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

SillyTavern 使用 OpenAI API，模型库里的每个文本模型都支持：Claude、GPT、Gemini 等等，用各自的 ID 指定。

这个设置的说明见 [SillyTavern 自己的文档](https://docs.sillytavern.app/usage/api-connections/openai/)。

## 更多聊天应用 {#more}

- [Open WebUI](/zh/integrations/open-webui/)：自托管的聊天界面，可以接入各种模型后端。
- [LibreChat](/zh/integrations/librechat/)
- [LobeHub](/zh/integrations/lobehub/)：构建 AI 智能体并与之协作的工作空间。
- [Cherry Studio](/zh/integrations/cherry-studio/)：桌面客户端，可以和多家 AI 供应商的模型聊天。
- [AnythingLLM](/zh/integrations/anythingllm/)
- [Jan](/zh/integrations/jan/)
