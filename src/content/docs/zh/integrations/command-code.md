---
title: "Command Code"
description: "在 Command Code 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容 API。"
head:
  - tag: title
    content: "Command Code 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

在终端里运行编程智能体。用一个 Base URL 和一个密钥，把 Command Code 接到 ExoticRouter：这里是要填的值，以及它们在 Command Code 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 配置文件 {#config}

这是一个示例，只列了几个模型，密钥用占位符代替。把 `sk-er-YOUR-KEY` 换成你自己的密钥。

`providers.json` 放在这里：

| 系统 | 路径 |
| --- | --- |
| macOS | `~/.commandcode/providers.json` |
| Linux | `~/.commandcode/providers.json` |
| Windows | `%USERPROFILE%\.commandcode\providers.json` |

```json title="providers.json"
{
  "provider": {
    "exoticrouter": {
      "name": "ExoticRouter",
      "baseURL": "https://api.exoticrouter.com/v1",
      "apiKey": "$EXOTICROUTER_API_KEY",
      "models": {
        "anthropic/claude-fable-5-2": { "name": "Claude Fable 5.2", "contextWindow": 1000000, "maxOutput": 64000, "reasoning": true },
        "anthropic/claude-haiku-5-5": { "name": "Claude Haiku 5.5", "contextWindow": 1000000, "maxOutput": 64000, "reasoning": true },
        "anthropic/claude-opus-5": { "name": "Claude Opus 5", "contextWindow": 1000000, "maxOutput": 64000, "reasoning": true },
        "anthropic/claude-opus-5-5": { "name": "Claude Opus 5.5", "contextWindow": 1000000, "maxOutput": 128000, "reasoning": true },
        "anthropic/claude-sonnet-5": { "name": "Claude Sonnet 5", "contextWindow": 1000000, "maxOutput": 64000, "reasoning": true },
        "anthropic/claude-sonnet-5-5": { "name": "Claude Sonnet 5.5", "contextWindow": 1000000, "maxOutput": 64000, "reasoning": true },
        "openai/gpt-6.1-sol": { "name": "GPT-6.1 Sol", "contextWindow": 1050000, "maxOutput": 128000, "reasoning": true },
        "openai/gpt-6.2-astra": { "name": "GPT-6.2 Astra", "contextWindow": 1050000, "maxOutput": 128000, "reasoning": true },
        "openai/gpt-6.2-sol": { "name": "GPT-6.2 Sol", "contextWindow": 1050000, "maxOutput": 128000, "reasoning": true },
        "360/gpt-6.1-sol": { "name": "gpt-6.1-sol", "contextWindow": 128000, "maxOutput": 16384 }
      }
    }
  }
}
```

如果这个文件已经存在，把这些内容加进去，保留你已有的设置。

```sh title="env.sh"
export EXOTICROUTER_API_KEY="sk-er-YOUR-KEY"
```

## 然后 {#then}

Command Code 不接受写在文件里的密钥，所以要在 shell 配置文件里把 `EXOTICROUTER_API_KEY` 设为你的密钥（Windows 上设为用户变量）：这一步需要手动完成。然后启动 `cmd`，打开 `/model`，在 ExoticRouter 下面选一个模型。

## 安装 Command Code {#install}

如果机器上还没有 Command Code，这是它自己的安装命令：

| 系统 | 命令 |
| --- | --- |
| macOS | `npm i -g command-code` |
| Linux | `npm i -g command-code` |
| Windows | `npm i -g command-code` |

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=command-code)页面会为 Command Code 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

Command Code 使用 OpenAI API，模型库里的每个文本模型都支持：Claude、GPT、Gemini 等等，用各自的 ID 指定。

这个设置的说明见 [Command Code 自己的文档](https://commandcode.ai/docs/byok)。

## 更多编程智能体 {#more}

- [Claude Code](/zh/integrations/claude-code/)：在终端、IDE 或网页里处理代码库。
- [Codex](/zh/integrations/openai-codex/)：通过编程智能体完成软件工程任务。
- [OpenCode](/zh/integrations/opencode/)：开源编程智能体，可配置模型供应商。
- [Kilo Code](/zh/integrations/kilo/)：开源编程智能体，用来修改和处理代码仓库。
- [Qwen Code](/zh/integrations/qwen-code/)：在终端里运行 Qwen 编程智能体。
- [Gemini CLI](/zh/integrations/gemini-cli/)：把 Google 的 Gemini 智能体带进终端。
