---
title: "Hermes Agent"
description: "在 Hermes Agent 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容、Anthropic API。"
head:
  - tag: title
    content: "Hermes Agent 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

常驻的个人智能体，带工具、记忆和消息集成。用一个 Base URL 和一个密钥，把 Hermes Agent 接到 ExoticRouter：这里是要填的值，以及它们在 Hermes Agent 里填在哪里。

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

`config.yaml` 放在这里：

| 系统 | 路径 |
| --- | --- |
| macOS | `~/.hermes/config.yaml` |
| Linux | `~/.hermes/config.yaml` |
| Windows | `%LOCALAPPDATA%\hermes\config.yaml` |

```yaml title="config.yaml"
providers:
  exoticrouter:
    api: https://api.exoticrouter.com/v1
    key_env: EXOTICROUTER_API_KEY
    transport: chat_completions
    default_model: anthropic/claude-opus-5-5
    models:
      "anthropic/claude-fable-5-2":
        context_length: 1000000
        supports_vision: true
      "anthropic/claude-haiku-5-5":
        context_length: 1000000
        supports_vision: true
      "anthropic/claude-opus-5":
        context_length: 1000000
        supports_vision: true
      "anthropic/claude-opus-5-5":
        context_length: 1000000
        supports_vision: true
      "anthropic/claude-sonnet-5":
        context_length: 1000000
        supports_vision: true
      "anthropic/claude-sonnet-5-5":
        context_length: 1000000
        supports_vision: true
      "openai/gpt-6.1-sol":
        context_length: 1050000
        supports_vision: true
      "openai/gpt-6.2-astra":
        context_length: 1050000
        supports_vision: true
      "openai/gpt-6.2-sol":
        context_length: 1050000
        supports_vision: true
      "360/gpt-6.1-sol":
        context_length: 128000
        supports_vision: false
```

如果这个文件已经存在，把这些内容加进去，保留你已有的设置。

`.env` 放在这里：

| 系统 | 路径 |
| --- | --- |
| macOS | `~/.hermes/.env` |
| Linux | `~/.hermes/.env` |
| Windows | `%LOCALAPPDATA%\hermes\.env` |

```sh title=".env"
EXOTICROUTER_API_KEY=sk-er-YOUR-KEY
```

如果这个文件已经存在，把这些内容加进去，保留你已有的设置。

## 然后 {#then}

先用 `hermes config set model.provider custom:exoticrouter` 和 `hermes config set model.default anthropic/claude-opus-5-5` 选定供应商，只需运行一次。然后启动 `hermes`；用 `/model` 切换模型。

## 安装 Hermes Agent {#install}

如果机器上还没有 Hermes Agent，这是它自己的安装命令：

| 系统 | 命令 |
| --- | --- |
| macOS | `curl -fsSL https://hermes-agent.nousresearch.com/install.sh \| bash` |
| Linux | `curl -fsSL https://hermes-agent.nousresearch.com/install.sh \| bash` |
| Windows | `iex (irm https://hermes-agent.nousresearch.com/install.ps1)` |

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=hermes-agent)页面会为 Hermes Agent 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

| API | 模型 |
| --- | --- |
| OpenAI 兼容 | 模型库里的所有文本模型 |
| Anthropic | Claude 模型 |

这个设置的说明见 [Hermes Agent 自己的文档](https://hermes-agent.nousresearch.com/docs/integrations/providers)。

## 更多编程智能体 {#more}

- [Claude Code](/zh/integrations/claude-code/)：在终端、IDE 或网页里处理代码库。
- [Codex](/zh/integrations/openai-codex/)：通过编程智能体完成软件工程任务。
- [OpenCode](/zh/integrations/opencode/)：开源编程智能体，可配置模型供应商。
- [Kilo Code](/zh/integrations/kilo/)：开源编程智能体，用来修改和处理代码仓库。
- [Qwen Code](/zh/integrations/qwen-code/)：在终端里运行 Qwen 编程智能体。
- [Gemini CLI](/zh/integrations/gemini-cli/)：把 Google 的 Gemini 智能体带进终端。
