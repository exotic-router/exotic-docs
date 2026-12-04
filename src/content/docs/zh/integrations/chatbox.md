---
title: "Chatbox"
description: "在 Chatbox 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容 API。"
head:
  - tag: title
    content: "Chatbox 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

用一个 Base URL 和一个密钥，把 Chatbox 接到 ExoticRouter：这里是要填的值，以及它们在 Chatbox 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 Chatbox 里 {#steps}

1. 打开 Settings，选择 Model Provider，点击底部的 Add。
2. 输入供应商名称：`ExoticRouter`
3. 选择 **API type**：`OpenAI API compatible`
4. 粘贴 **API Key**：`sk-er-YOUR-KEY`
5. 粘贴 **API Host**：`https://api.exoticrouter.com`
6. 添加一个模型，输入这个 ID：`anthropic/claude-opus-5-5`
7. 保存，然后点击 Check。

## 然后 {#then}

API 路径保持默认的 /v1/chat/completions。如果你的版本显示的默认值是 /chat/completions，就在 API Host 里改填 https://api.exoticrouter.com/v1。

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=chatbox)页面会为 Chatbox 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

Chatbox 使用 OpenAI API，模型库里的每个文本模型都支持：Claude、GPT、Gemini 等等，用各自的 ID 指定。

这个设置的说明见 [Chatbox 自己的文档](https://docs.chatboxai.app/en/guides/providers)。

## 更多聊天应用 {#more}

- [Open WebUI](/zh/integrations/open-webui/)：自托管的聊天界面，可以接入各种模型后端。
- [SillyTavern](/zh/integrations/sillytavern/)
- [LibreChat](/zh/integrations/librechat/)
- [LobeHub](/zh/integrations/lobehub/)：构建 AI 智能体并与之协作的工作空间。
- [Cherry Studio](/zh/integrations/cherry-studio/)：桌面客户端，可以和多家 AI 供应商的模型聊天。
- [AnythingLLM](/zh/integrations/anythingllm/)
