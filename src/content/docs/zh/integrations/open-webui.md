---
title: "Open WebUI"
description: "在 Open WebUI 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容 API。"
head:
  - tag: title
    content: "Open WebUI 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

自托管的聊天界面，可以接入各种模型后端。用一个 Base URL 和一个密钥，把 Open WebUI 接到 ExoticRouter：这里是要填的值，以及它们在 Open WebUI 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 Open WebUI 里 {#steps}

1. 用管理员账号登录，打开 Settings，进入 Connections，在 Manage OpenAI API Connections 下点击 Add Connection。
2. 粘贴 **URL**：`https://api.exoticrouter.com/v1`
3. 粘贴 **API Key**：`sk-er-YOUR-KEY`
4. 点击 URL 旁边的 Verify Connection，然后点击 Save。

## 然后 {#then}

保存之后，模型会出现在模型选择器里。如果列表一直是空的，把模型页面上的 ID 填进 Model IDs，再点加号图标。

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=open-webui)页面会为 Open WebUI 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

Open WebUI 使用 OpenAI API，模型库里的每个文本模型都支持：Claude、GPT、Gemini 等等，用各自的 ID 指定。

这个设置的说明见 [Open WebUI 自己的文档](https://docs.openwebui.com/getting-started/quick-start/connect-a-provider/starting-with-openai-compatible)。

## 更多聊天应用 {#more}

- [SillyTavern](/zh/integrations/sillytavern/)
- [LibreChat](/zh/integrations/librechat/)
- [LobeHub](/zh/integrations/lobehub/)：构建 AI 智能体并与之协作的工作空间。
- [Cherry Studio](/zh/integrations/cherry-studio/)：桌面客户端，可以和多家 AI 供应商的模型聊天。
- [AnythingLLM](/zh/integrations/anythingllm/)
- [Jan](/zh/integrations/jan/)
