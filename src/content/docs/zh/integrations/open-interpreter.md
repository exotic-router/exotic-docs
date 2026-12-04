---
title: "Open Interpreter"
description: "在 Open Interpreter 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容、Anthropic API。"
head:
  - tag: title
    content: "Open Interpreter 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

终端编程智能体，可以使用本地开发工具。用一个 Base URL 和一个密钥，把 Open Interpreter 接到 ExoticRouter：这里是要填的值，以及它们在 Open Interpreter 里填在哪里。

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

`config.toml` 放在这里：

| 系统 | 路径 |
| --- | --- |
| macOS | `~/.openinterpreter/config.toml` |
| Linux | `~/.openinterpreter/config.toml` |
| Windows | `%USERPROFILE%\.openinterpreter\config.toml` |

```toml title="config.toml"
[model_providers.exoticrouter]
name = "ExoticRouter"
base_url = "https://api.exoticrouter.com/v1"
experimental_bearer_token = "sk-er-YOUR-KEY"
wire_api = "chat"

[profiles.exoticrouter]
model_provider = "exoticrouter"
model = "anthropic/claude-opus-5-5"
```

如果这个文件已经存在，把这些内容加进去，保留你已有的设置。

## 然后 {#then}

用 `interpreter --profile exoticrouter` 启动。用 `/model` 切换模型。

## 安装 Open Interpreter {#install}

如果机器上还没有 Open Interpreter，这是它自己的安装命令：

| 系统 | 命令 |
| --- | --- |
| macOS | `curl -fsSL https://www.openinterpreter.com/install \| sh` |
| Linux | `curl -fsSL https://www.openinterpreter.com/install \| sh` |
| Windows | `irm https://www.openinterpreter.com/install.ps1 \| iex` |

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=open-interpreter)页面会为 Open Interpreter 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

| API | 模型 |
| --- | --- |
| OpenAI 兼容 | 模型库里的所有文本模型 |
| Anthropic | Claude 模型 |

这个设置的说明见 [Open Interpreter 自己的文档](https://www.openinterpreter.com/docs/terminal/config)。

## 更多编程智能体 {#more}

- [Claude Code](/zh/integrations/claude-code/)：在终端、IDE 或网页里处理代码库。
- [Codex](/zh/integrations/openai-codex/)：通过编程智能体完成软件工程任务。
- [OpenCode](/zh/integrations/opencode/)：开源编程智能体，可配置模型供应商。
- [Kilo Code](/zh/integrations/kilo/)：开源编程智能体，用来修改和处理代码仓库。
- [Qwen Code](/zh/integrations/qwen-code/)：在终端里运行 Qwen 编程智能体。
- [Gemini CLI](/zh/integrations/gemini-cli/)：把 Google 的 Gemini 智能体带进终端。
