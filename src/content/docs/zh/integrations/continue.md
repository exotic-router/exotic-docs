---
title: "Continue"
description: "在 Continue 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容 API。"
head:
  - tag: title
    content: "Continue 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

在代码仓库上运行可配置的 AI 检查和编程工作流。用一个 Base URL 和一个密钥，把 Continue 接到 ExoticRouter：这里是要填的值，以及它们在 Continue 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 配置文件 {#config}

这是一个示例，只列了几个模型，密钥用占位符代替。把 `sk-er-YOUR-KEY` 换成你自己的密钥。

`config.yaml` 放在这里：

| 系统 | 路径 |
| --- | --- |
| macOS | `~/.continue/config.yaml` |
| Linux | `~/.continue/config.yaml` |
| Windows | `%USERPROFILE%\.continue\config.yaml` |

```yaml title="config.yaml"
models:
  - name: "Claude Fable 5.2 (ExoticRouter)"
    provider: openai
    model: anthropic/claude-fable-5-2
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1000000
      maxTokens: 64000
  - name: "Claude Haiku 5.5 (ExoticRouter)"
    provider: openai
    model: anthropic/claude-haiku-5-5
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1000000
      maxTokens: 64000
  - name: "Claude Opus 5 (ExoticRouter)"
    provider: openai
    model: anthropic/claude-opus-5
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1000000
      maxTokens: 64000
  - name: "Claude Opus 5.5 (ExoticRouter)"
    provider: openai
    model: anthropic/claude-opus-5-5
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1000000
      maxTokens: 128000
  - name: "Claude Sonnet 5 (ExoticRouter)"
    provider: openai
    model: anthropic/claude-sonnet-5
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1000000
      maxTokens: 64000
  - name: "Claude Sonnet 5.5 (ExoticRouter)"
    provider: openai
    model: anthropic/claude-sonnet-5-5
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1000000
      maxTokens: 64000
  - name: "GPT-6.1 Sol (ExoticRouter)"
    provider: openai
    model: openai/gpt-6.1-sol
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1050000
      maxTokens: 128000
  - name: "GPT-6.2 Astra (ExoticRouter)"
    provider: openai
    model: openai/gpt-6.2-astra
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1050000
      maxTokens: 128000
  - name: "GPT-6.2 Sol (ExoticRouter)"
    provider: openai
    model: openai/gpt-6.2-sol
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1050000
      maxTokens: 128000
  - name: "gpt-6.1-sol (ExoticRouter)"
    provider: openai
    model: 360/gpt-6.1-sol
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    defaultCompletionOptions:
      contextLength: 128000
      maxTokens: 16384
```

## 然后 {#then}

打开 `config.yaml`（点 Continue 面板里的齿轮就能打开），把这些条目加进它的 `models:` 列表；如果文件里没有这个列表，就把整段原样粘贴进去。然后在 Continue 的聊天里选模型。

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=continue)页面会为 Continue 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

Continue 使用 OpenAI API，模型库里的每个文本模型都支持：Claude、GPT、Gemini 等等，用各自的 ID 指定。

这个设置的说明见 [Continue 自己的文档](https://docs.continue.dev/customize/deep-dives/configuration)。

## 更多编辑器 {#more}

- [Cline](/zh/integrations/cline/)：通过智能体读写项目文件、运行开发工具。
- [Zed](/zh/integrations/zed/)：把编程智能体和编辑功能集成在一个协作编辑器里。
- [VS Code](/zh/integrations/vs-code/)
- [JetBrains AI Assistant](/zh/integrations/jetbrains-ai-assistant/)：为 JetBrains IDE 加上代码建议和 AI 聊天。
- [TRAE](/zh/integrations/trae/)：AI 开发环境，用来规划和编写软件。
