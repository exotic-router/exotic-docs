---
title: "Goose"
description: "在 Goose 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容、Anthropic API。"
head:
  - tag: title
    content: "Goose 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

可扩展的本地智能体，用于工程工作。用一个 Base URL 和一个密钥，把 Goose 接到 ExoticRouter：这里是要填的值，以及它们在 Goose 里填在哪里。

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

`exoticrouter.json` 放在这里：

| 系统 | 路径 |
| --- | --- |
| macOS | `~/.config/goose/custom_providers/exoticrouter.json` |
| Linux | `~/.config/goose/custom_providers/exoticrouter.json` |
| Windows | `%APPDATA%\Block\goose\config\custom_providers\exoticrouter.json` |

```json title="exoticrouter.json"
{
  "name": "exoticrouter",
  "engine": "openai",
  "display_name": "ExoticRouter",
  "api_key_env": "EXOTICROUTER_API_KEY",
  "base_url": "https://api.exoticrouter.com/v1/chat/completions",
  "models": [
    { "name": "anthropic/claude-fable-5-2", "context_limit": 1000000 },
    { "name": "anthropic/claude-haiku-5-5", "context_limit": 1000000 },
    { "name": "anthropic/claude-opus-5", "context_limit": 1000000 },
    { "name": "anthropic/claude-opus-5-5", "context_limit": 1000000 },
    { "name": "anthropic/claude-sonnet-5", "context_limit": 1000000 },
    { "name": "anthropic/claude-sonnet-5-5", "context_limit": 1000000 },
    { "name": "openai/gpt-6.1-sol", "context_limit": 1050000 },
    { "name": "openai/gpt-6.2-astra", "context_limit": 1050000 },
    { "name": "openai/gpt-6.2-sol", "context_limit": 1050000 },
    { "name": "360/gpt-6.1-sol", "context_limit": 128000 }
  ],
  "supports_streaming": true,
  "requires_auth": true
}
```

```sh title="env.sh"
export EXOTICROUTER_API_KEY="sk-er-YOUR-KEY"
```

## 然后 {#then}

Goose 只从环境变量读取密钥，所以要在 shell 配置文件里把 `EXOTICROUTER_API_KEY` 设为你的密钥（Windows 上设为用户变量）：这一步需要手动完成。然后运行 `goose session start --provider exoticrouter`；想指定模型，就把 `GOOSE_MODEL` 设为模型 ID，例如 `anthropic/claude-opus-5-5`。

## 安装 Goose {#install}

如果机器上还没有 Goose，这是它自己的安装命令：

| 系统 | 命令 |
| --- | --- |
| macOS | `curl -fsSL https://github.com/aaif-goose/goose/releases/download/stable/download_cli.sh \| bash` |
| Linux | `curl -fsSL https://github.com/aaif-goose/goose/releases/download/stable/download_cli.sh \| bash` |
| Windows | `Invoke-WebRequest -Uri "https://raw.githubusercontent.com/aaif-goose/goose/main/download_cli.ps1" -OutFile "download_cli.ps1"; .\download_cli.ps1` |

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=goose)页面会为 Goose 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

| API | 模型 |
| --- | --- |
| OpenAI 兼容 | 模型库里的所有文本模型 |
| Anthropic | Claude 模型 |

这个设置的说明见 [Goose 自己的文档](https://goose-docs.ai/docs/getting-started/providers/)。

## 更多编程智能体 {#more}

- [Claude Code](/zh/integrations/claude-code/)：在终端、IDE 或网页里处理代码库。
- [Codex](/zh/integrations/openai-codex/)：通过编程智能体完成软件工程任务。
- [OpenCode](/zh/integrations/opencode/)：开源编程智能体，可配置模型供应商。
- [Kilo Code](/zh/integrations/kilo/)：开源编程智能体，用来修改和处理代码仓库。
- [Qwen Code](/zh/integrations/qwen-code/)：在终端里运行 Qwen 编程智能体。
- [Gemini CLI](/zh/integrations/gemini-cli/)：把 Google 的 Gemini 智能体带进终端。
