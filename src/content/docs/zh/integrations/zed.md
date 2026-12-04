---
title: "Zed"
description: "在 Zed 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容、Anthropic API。"
head:
  - tag: title
    content: "Zed 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

把编程智能体和编辑功能集成在一个协作编辑器里。用一个 Base URL 和一个密钥，把 Zed 接到 ExoticRouter：这里是要填的值，以及它们在 Zed 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL（OpenAI 兼容 API） | `https://api.exoticrouter.com/v1` |
| Base URL（Anthropic API） | `https://api.exoticrouter.com` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 配置文件 {#config}

这是一个示例，只列了几个模型，密钥用占位符代替。把 `sk-er-YOUR-KEY` 换成你自己的密钥。

```json title="settings.json"
{
  "language_models": {
    "openai_compatible": {
      "exoticrouter": {
        "api_url": "https://api.exoticrouter.com/v1",
        "available_models": [
          { "name": "anthropic/claude-fable-5-2", "display_name": "Claude Fable 5.2", "max_tokens": 1000000, "max_output_tokens": 64000, "capabilities": { "tools": true, "images": true } },
          { "name": "anthropic/claude-haiku-5-5", "display_name": "Claude Haiku 5.5", "max_tokens": 1000000, "max_output_tokens": 64000, "capabilities": { "tools": true, "images": true } },
          { "name": "anthropic/claude-opus-5", "display_name": "Claude Opus 5", "max_tokens": 1000000, "max_output_tokens": 64000, "capabilities": { "tools": true, "images": true } },
          { "name": "anthropic/claude-opus-5-5", "display_name": "Claude Opus 5.5", "max_tokens": 1000000, "max_output_tokens": 128000, "capabilities": { "tools": true, "images": true } },
          { "name": "anthropic/claude-sonnet-5", "display_name": "Claude Sonnet 5", "max_tokens": 1000000, "max_output_tokens": 64000, "capabilities": { "tools": true, "images": true } },
          { "name": "anthropic/claude-sonnet-5-5", "display_name": "Claude Sonnet 5.5", "max_tokens": 1000000, "max_output_tokens": 64000, "capabilities": { "tools": true, "images": true } },
          { "name": "openai/gpt-6.1-sol", "display_name": "GPT-6.1 Sol", "max_tokens": 1050000, "max_output_tokens": 128000, "capabilities": { "tools": true, "images": true } },
          { "name": "openai/gpt-6.2-astra", "display_name": "GPT-6.2 Astra", "max_tokens": 1050000, "max_output_tokens": 128000, "capabilities": { "tools": true, "images": true } },
          { "name": "openai/gpt-6.2-sol", "display_name": "GPT-6.2 Sol", "max_tokens": 1050000, "max_output_tokens": 128000, "capabilities": { "tools": true, "images": true } },
          { "name": "360/gpt-6.1-sol", "display_name": "gpt-6.1-sol", "max_tokens": 128000, "max_output_tokens": 16384, "capabilities": { "tools": false, "images": false } }
        ]
      }
    }
  }
}
```

## 然后 {#then}

打开 Zed 的设置文件（在命令面板里运行 `zed: open settings file`；macOS 和 Linux 上是 `~/.config/zed/settings.json`，Windows 上是 `%APPDATA%\Zed\settings.json`），把这段内容加到最外层的花括号里，和你的其他设置并列。Zed 从变量 `EXOTICROUTER_API_KEY` 读取密钥，所以把它设为 sk-er-YOUR-KEY，再从这个 shell 启动 Zed；也可以在 Settings、AI、LLM Providers 里粘贴密钥。这一步需要手动完成。然后在 Agent 面板里选模型。

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=zed)页面会为 Zed 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

| API | 模型 |
| --- | --- |
| OpenAI 兼容 | 模型库里的所有文本模型 |
| Anthropic | Claude 模型 |

这个设置的说明见 [Zed 自己的文档](https://zed.dev/docs/ai/use-api-access)。

## 更多编辑器 {#more}

- [Cline](/zh/integrations/cline/)：通过智能体读写项目文件、运行开发工具。
- [Continue](/zh/integrations/continue/)：在代码仓库上运行可配置的 AI 检查和编程工作流。
- [VS Code](/zh/integrations/vs-code/)
- [JetBrains AI Assistant](/zh/integrations/jetbrains-ai-assistant/)：为 JetBrains IDE 加上代码建议和 AI 聊天。
- [TRAE](/zh/integrations/trae/)：AI 开发环境，用来规划和编写软件。
