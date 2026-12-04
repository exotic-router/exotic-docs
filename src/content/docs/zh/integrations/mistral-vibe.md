---
title: "Mistral Vibe"
description: "在 Mistral Vibe 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容、Anthropic API。"
head:
  - tag: title
    content: "Mistral Vibe 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

在终端里运行 Mistral 的编程助手。用一个 Base URL 和一个密钥，把 Mistral Vibe 接到 ExoticRouter：这里是要填的值，以及它们在 Mistral Vibe 里填在哪里。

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
| macOS | `~/.vibe/config.toml` |
| Linux | `~/.vibe/config.toml` |
| Windows | `%USERPROFILE%\.vibe\config.toml` |

```toml title="config.toml"
[[providers]]
name = "exoticrouter"
api_base = "https://api.exoticrouter.com/v1"
api_key_env_var = "EXOTICROUTER_API_KEY"
api_style = "openai"
backend = "generic"

[[models]]
name = "anthropic/claude-fable-5-2"
provider = "exoticrouter"
alias = "anthropic-claude-fable-5-2"
display_name = "Claude Fable 5.2"
max_context_length = 1000000
max_output_tokens = 64000
supports_images = true

[[models]]
name = "anthropic/claude-haiku-5-5"
provider = "exoticrouter"
alias = "anthropic-claude-haiku-5-5"
display_name = "Claude Haiku 5.5"
max_context_length = 1000000
max_output_tokens = 64000
supports_images = true

[[models]]
name = "anthropic/claude-opus-5"
provider = "exoticrouter"
alias = "anthropic-claude-opus-5"
display_name = "Claude Opus 5"
max_context_length = 1000000
max_output_tokens = 64000
supports_images = true

[[models]]
name = "anthropic/claude-opus-5-5"
provider = "exoticrouter"
alias = "anthropic-claude-opus-5-5"
display_name = "Claude Opus 5.5"
max_context_length = 1000000
max_output_tokens = 128000
supports_images = true

[[models]]
name = "anthropic/claude-sonnet-5"
provider = "exoticrouter"
alias = "anthropic-claude-sonnet-5"
display_name = "Claude Sonnet 5"
max_context_length = 1000000
max_output_tokens = 64000
supports_images = true

[[models]]
name = "anthropic/claude-sonnet-5-5"
provider = "exoticrouter"
alias = "anthropic-claude-sonnet-5-5"
display_name = "Claude Sonnet 5.5"
max_context_length = 1000000
max_output_tokens = 64000
supports_images = true

[[models]]
name = "openai/gpt-6.1-sol"
provider = "exoticrouter"
alias = "openai-gpt-6-1-sol"
display_name = "GPT-6.1 Sol"
max_context_length = 1050000
max_output_tokens = 128000
supports_images = true

[[models]]
name = "openai/gpt-6.2-astra"
provider = "exoticrouter"
alias = "openai-gpt-6-2-astra"
display_name = "GPT-6.2 Astra"
max_context_length = 1050000
max_output_tokens = 128000
supports_images = true

[[models]]
name = "openai/gpt-6.2-sol"
provider = "exoticrouter"
alias = "openai-gpt-6-2-sol"
display_name = "GPT-6.2 Sol"
max_context_length = 1050000
max_output_tokens = 128000
supports_images = true

[[models]]
name = "360/gpt-6.1-sol"
provider = "exoticrouter"
alias = "360-gpt-6-1-sol"
display_name = "gpt-6.1-sol"
max_context_length = 128000
max_output_tokens = 16384
```

如果这个文件已经存在，把这些内容加进去，保留你已有的设置。

`.env` 放在这里：

| 系统 | 路径 |
| --- | --- |
| macOS | `~/.vibe/.env` |
| Linux | `~/.vibe/.env` |
| Windows | `%USERPROFILE%\.vibe\.env` |

```sh title=".env"
EXOTICROUTER_API_KEY=sk-er-YOUR-KEY
```

如果这个文件已经存在，把这些内容加进去，保留你已有的设置。

## 然后 {#then}

启动 `vibe`，用 `/model` 选模型。想直接用某个模型启动，把 `VIBE_ACTIVE_MODEL` 设为 `anthropic-claude-opus-5-5`。

## 安装 Mistral Vibe {#install}

如果机器上还没有 Mistral Vibe，这是它自己的安装命令：

| 系统 | 命令 |
| --- | --- |
| macOS | `curl -LsSf https://mistral.ai/vibe/install.sh \| bash` |
| Linux | `curl -LsSf https://mistral.ai/vibe/install.sh \| bash` |
| Windows | `powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 \| iex"; uv tool install --python 3.14 mistral-vibe` |

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=mistral-vibe)页面会为 Mistral Vibe 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

| API | 模型 |
| --- | --- |
| OpenAI 兼容 | 模型库里的所有文本模型 |
| Anthropic | Claude 模型 |

这个设置的说明见 [Mistral Vibe 自己的文档](https://docs.mistral.ai/vibe/code/cli/configuration-reference)。

## 更多编程智能体 {#more}

- [Claude Code](/zh/integrations/claude-code/)：在终端、IDE 或网页里处理代码库。
- [Codex](/zh/integrations/openai-codex/)：通过编程智能体完成软件工程任务。
- [OpenCode](/zh/integrations/opencode/)：开源编程智能体，可配置模型供应商。
- [Kilo Code](/zh/integrations/kilo/)：开源编程智能体，用来修改和处理代码仓库。
- [Qwen Code](/zh/integrations/qwen-code/)：在终端里运行 Qwen 编程智能体。
- [Gemini CLI](/zh/integrations/gemini-cli/)：把 Google 的 Gemini 智能体带进终端。
