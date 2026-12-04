---
title: "Kilo Code"
description: "在 Kilo Code 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容、Anthropic API。"
head:
  - tag: title
    content: "Kilo Code 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

开源编程智能体，用来修改和处理代码仓库。用一个 Base URL 和一个密钥，把 Kilo Code 接到 ExoticRouter：这里是要填的值，以及它们在 Kilo Code 里填在哪里。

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

`kilo.jsonc` 放在这里：

| 系统 | 路径 |
| --- | --- |
| macOS | `~/.config/kilo/kilo.jsonc` |
| Linux | `~/.config/kilo/kilo.jsonc` |
| Windows | `%USERPROFILE%\.config\kilo\kilo.jsonc` |

```json title="kilo.jsonc"
{
  "$schema": "https://app.kilo.ai/config.json",
  "provider": {
    "exoticrouter": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "ExoticRouter",
      "options": {
        "baseURL": "https://api.exoticrouter.com/v1",
        "apiKey": "sk-er-YOUR-KEY"
      },
      "models": {
        "anthropic-claude-fable-5-2": { "id": "anthropic/claude-fable-5-2", "name": "Claude Fable 5.2", "limit": { "context": 1000000, "output": 64000 }, "tool_call": true, "reasoning": true, "attachment": true },
        "anthropic-claude-haiku-5-5": { "id": "anthropic/claude-haiku-5-5", "name": "Claude Haiku 5.5", "limit": { "context": 1000000, "output": 64000 }, "tool_call": true, "reasoning": true, "attachment": true },
        "anthropic-claude-opus-5": { "id": "anthropic/claude-opus-5", "name": "Claude Opus 5", "limit": { "context": 1000000, "output": 64000 }, "tool_call": true, "reasoning": true, "attachment": true },
        "anthropic-claude-opus-5-5": { "id": "anthropic/claude-opus-5-5", "name": "Claude Opus 5.5", "limit": { "context": 1000000, "output": 128000 }, "tool_call": true, "reasoning": true, "attachment": true },
        "anthropic-claude-sonnet-5": { "id": "anthropic/claude-sonnet-5", "name": "Claude Sonnet 5", "limit": { "context": 1000000, "output": 64000 }, "tool_call": true, "reasoning": true, "attachment": true },
        "anthropic-claude-sonnet-5-5": { "id": "anthropic/claude-sonnet-5-5", "name": "Claude Sonnet 5.5", "limit": { "context": 1000000, "output": 64000 }, "tool_call": true, "reasoning": true, "attachment": true },
        "openai-gpt-6-1-sol": { "id": "openai/gpt-6.1-sol", "name": "GPT-6.1 Sol", "limit": { "context": 1050000, "output": 128000 }, "tool_call": true, "reasoning": true, "attachment": true },
        "openai-gpt-6-2-astra": { "id": "openai/gpt-6.2-astra", "name": "GPT-6.2 Astra", "limit": { "context": 1050000, "output": 128000 }, "tool_call": true, "reasoning": true, "attachment": true },
        "openai-gpt-6-2-sol": { "id": "openai/gpt-6.2-sol", "name": "GPT-6.2 Sol", "limit": { "context": 1050000, "output": 128000 }, "tool_call": true, "reasoning": true, "attachment": true },
        "360-gpt-6-1-sol": { "id": "360/gpt-6.1-sol", "name": "gpt-6.1-sol", "limit": { "context": 128000, "output": 16384 } }
      }
    }
  },
  "model": "exoticrouter/anthropic-claude-opus-5-5"
}
```

如果这个文件已经存在，把这些内容加进去，保留你已有的设置。

## 然后 {#then}

启动 `kilo`，用 `/models` 选模型：它们列在 ExoticRouter 下面。VS Code 的 Kilo 扩展读的是同一个文件。

## 安装 Kilo Code {#install}

如果机器上还没有 Kilo Code，这是它自己的安装命令：

| 系统 | 命令 |
| --- | --- |
| macOS | `npm install -g @kilocode/cli` |
| Linux | `npm install -g @kilocode/cli` |
| Windows | `npm install -g @kilocode/cli` |

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=kilo)页面会为 Kilo Code 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

| API | 模型 |
| --- | --- |
| OpenAI 兼容 | 模型库里的所有文本模型 |
| Anthropic | Claude 模型 |

这个设置的说明见 [Kilo Code 自己的文档](https://kilo.ai/docs/ai-providers/openai-compatible)。

## 更多编程智能体 {#more}

- [Claude Code](/zh/integrations/claude-code/)：在终端、IDE 或网页里处理代码库。
- [Codex](/zh/integrations/openai-codex/)：通过编程智能体完成软件工程任务。
- [OpenCode](/zh/integrations/opencode/)：开源编程智能体，可配置模型供应商。
- [Qwen Code](/zh/integrations/qwen-code/)：在终端里运行 Qwen 编程智能体。
- [Gemini CLI](/zh/integrations/gemini-cli/)：把 Google 的 Gemini 智能体带进终端。
- [Goose](/zh/integrations/goose/)：可扩展的本地智能体，用于工程工作。
