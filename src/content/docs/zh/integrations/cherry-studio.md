---
title: "Cherry Studio"
description: "在 Cherry Studio 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容、Anthropic、Gemini API。"
head:
  - tag: title
    content: "Cherry Studio 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

桌面客户端，可以和多家 AI 供应商的模型聊天。用一个 Base URL 和一个密钥，把 Cherry Studio 接到 ExoticRouter：这里是要填的值，以及它们在 Cherry Studio 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL（OpenAI 兼容 API） | `https://api.exoticrouter.com/v1` |
| Base URL（Anthropic API） | `https://api.exoticrouter.com` |
| Base URL（Gemini API） | `https://api.exoticrouter.com` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 Cherry Studio 里 {#steps}

1. 打开 Settings（齿轮图标），进入 Model Services 标签页，点击 + Add Provider。
2. 输入 **Provider Name**：`ExoticRouter`
3. 粘贴 **API Key**：`sk-er-YOUR-KEY`
4. 把这个地址粘贴为 OpenAI 接口地址，保留末尾的斜杠：`https://api.exoticrouter.com/v1/`
5. 点击 Add。然后点击 Manage（或 Get model list），在想用的模型旁边点 +。想手动添加，就输入这个 ID：`anthropic/claude-opus-5-5`
6. 开启供应商页面右上角的开关。

## 然后 {#then}

末尾少了斜杠，Cherry Studio 可能会请求错误的路径。密钥旁边的检测按钮用列表里最后一个模型来测试，所以要先添加一个模型。

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=cherry-studio)页面会为 Cherry Studio 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

| API | 模型 |
| --- | --- |
| OpenAI 兼容 | 模型库里的所有文本模型 |
| Anthropic | Claude 模型 |
| Gemini | Gemini 模型 |

这个设置的说明见 [Cherry Studio 自己的文档](https://docs.cherryai.com.cn/docs/en-us/pre-basic/providers/zi-ding-yi-fu-wu-shang)。

## 更多聊天应用 {#more}

- [Open WebUI](/zh/integrations/open-webui/)：自托管的聊天界面，可以接入各种模型后端。
- [SillyTavern](/zh/integrations/sillytavern/)
- [LibreChat](/zh/integrations/librechat/)
- [LobeHub](/zh/integrations/lobehub/)：构建 AI 智能体并与之协作的工作空间。
- [AnythingLLM](/zh/integrations/anythingllm/)
- [Jan](/zh/integrations/jan/)
