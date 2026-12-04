---
title: "GitHub Copilot CLI"
description: "在 GitHub Copilot CLI 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容、Anthropic API。"
head:
  - tag: title
    content: "GitHub Copilot CLI 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

提供代码补全和聊天，并协助在 GitHub 上开发软件。用一个 Base URL 和一个密钥，把 GitHub Copilot CLI 接到 ExoticRouter：这里是要填的值，以及它们在 GitHub Copilot CLI 里填在哪里。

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

`providers.json` 放在这里：

| 系统 | 路径 |
| --- | --- |
| macOS | `~/.copilot/providers.json` |
| Linux | `~/.copilot/providers.json` |
| Windows | `%USERPROFILE%\.copilot\providers.json` |

```json title="providers.json"
{
  "providers": [
    { "name": "exoticrouter", "type": "openai", "baseUrl": "https://api.exoticrouter.com/v1", "apiKey": "sk-er-YOUR-KEY" }
  ],
  "models": [
    { "id": "anthropic-claude-fable-5-2", "provider": "exoticrouter", "wireModel": "anthropic/claude-fable-5-2", "name": "Claude Fable 5.2", "maxContextWindowTokens": 1000000, "maxOutputTokens": 64000, "capabilities": { "supports": { "toolCalls": true, "vision": true, "streaming": true } } },
    { "id": "anthropic-claude-haiku-5-5", "provider": "exoticrouter", "wireModel": "anthropic/claude-haiku-5-5", "name": "Claude Haiku 5.5", "maxContextWindowTokens": 1000000, "maxOutputTokens": 64000, "capabilities": { "supports": { "toolCalls": true, "vision": true, "streaming": true } } },
    { "id": "anthropic-claude-opus-5", "provider": "exoticrouter", "wireModel": "anthropic/claude-opus-5", "name": "Claude Opus 5", "maxContextWindowTokens": 1000000, "maxOutputTokens": 64000, "capabilities": { "supports": { "toolCalls": true, "vision": true, "streaming": true } } },
    { "id": "anthropic-claude-opus-5-5", "provider": "exoticrouter", "wireModel": "anthropic/claude-opus-5-5", "name": "Claude Opus 5.5", "maxContextWindowTokens": 1000000, "maxOutputTokens": 128000, "capabilities": { "supports": { "toolCalls": true, "vision": true, "streaming": true } } },
    { "id": "anthropic-claude-sonnet-5", "provider": "exoticrouter", "wireModel": "anthropic/claude-sonnet-5", "name": "Claude Sonnet 5", "maxContextWindowTokens": 1000000, "maxOutputTokens": 64000, "capabilities": { "supports": { "toolCalls": true, "vision": true, "streaming": true } } },
    { "id": "anthropic-claude-sonnet-5-5", "provider": "exoticrouter", "wireModel": "anthropic/claude-sonnet-5-5", "name": "Claude Sonnet 5.5", "maxContextWindowTokens": 1000000, "maxOutputTokens": 64000, "capabilities": { "supports": { "toolCalls": true, "vision": true, "streaming": true } } },
    { "id": "openai-gpt-6-1-sol", "provider": "exoticrouter", "wireModel": "openai/gpt-6.1-sol", "name": "GPT-6.1 Sol", "maxContextWindowTokens": 1050000, "maxOutputTokens": 128000, "capabilities": { "supports": { "toolCalls": true, "vision": true, "streaming": true } } },
    { "id": "openai-gpt-6-2-astra", "provider": "exoticrouter", "wireModel": "openai/gpt-6.2-astra", "name": "GPT-6.2 Astra", "maxContextWindowTokens": 1050000, "maxOutputTokens": 128000, "capabilities": { "supports": { "toolCalls": true, "vision": true, "streaming": true } } },
    { "id": "openai-gpt-6-2-sol", "provider": "exoticrouter", "wireModel": "openai/gpt-6.2-sol", "name": "GPT-6.2 Sol", "maxContextWindowTokens": 1050000, "maxOutputTokens": 128000, "capabilities": { "supports": { "toolCalls": true, "vision": true, "streaming": true } } },
    { "id": "360-gpt-6-1-sol", "provider": "exoticrouter", "wireModel": "360/gpt-6.1-sol", "name": "gpt-6.1-sol", "maxContextWindowTokens": 128000, "maxOutputTokens": 16384, "capabilities": { "supports": { "toolCalls": false, "vision": false, "streaming": true } } }
  ]
}
```

如果这个文件已经存在，把这些内容加进去，保留你已有的设置。

## 然后 {#then}

用 `copilot --model exoticrouter/anthropic-claude-opus-5-5` 启动，或者用 `/model` 选模型。

## 安装 GitHub Copilot CLI {#install}

如果机器上还没有 GitHub Copilot CLI，这是它自己的安装命令：

| 系统 | 命令 |
| --- | --- |
| macOS | `npm install -g @github/copilot` |
| Linux | `npm install -g @github/copilot` |
| Windows | `winget install GitHub.Copilot` |

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=github-copilot)页面会为 GitHub Copilot CLI 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

| API | 模型 |
| --- | --- |
| OpenAI 兼容 | 模型库里的所有文本模型 |
| Anthropic | Claude 模型 |

这个设置的说明见 [GitHub Copilot CLI 自己的文档](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-llm-models)。

## 更多编程智能体 {#more}

- [Claude Code](/zh/integrations/claude-code/)：在终端、IDE 或网页里处理代码库。
- [Codex](/zh/integrations/openai-codex/)：通过编程智能体完成软件工程任务。
- [OpenCode](/zh/integrations/opencode/)：开源编程智能体，可配置模型供应商。
- [Kilo Code](/zh/integrations/kilo/)：开源编程智能体，用来修改和处理代码仓库。
- [Qwen Code](/zh/integrations/qwen-code/)：在终端里运行 Qwen 编程智能体。
- [Gemini CLI](/zh/integrations/gemini-cli/)：把 Google 的 Gemini 智能体带进终端。
