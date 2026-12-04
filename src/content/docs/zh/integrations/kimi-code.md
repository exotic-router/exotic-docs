---
title: "Kimi Code"
description: "在 Kimi Code 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容、Anthropic、Gemini API。"
head:
  - tag: title
    content: "Kimi Code 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

运行 Moonshot 的 Kimi 编程智能体。用一个 Base URL 和一个密钥，把 Kimi Code 接到 ExoticRouter：这里是要填的值，以及它们在 Kimi Code 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL（OpenAI 兼容 API） | `https://api.exoticrouter.com/v1` |
| Base URL（Anthropic API） | `https://api.exoticrouter.com` |
| Base URL（Gemini API） | `https://api.exoticrouter.com` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 配置文件 {#config}

这是一个示例，只列了几个模型，密钥用占位符代替。把 `sk-er-YOUR-KEY` 换成你自己的密钥。

`config.toml` 放在这里：

| 系统 | 路径 |
| --- | --- |
| macOS | `~/.kimi-code/config.toml` |
| Linux | `~/.kimi-code/config.toml` |
| Windows | `%USERPROFILE%\.kimi-code\config.toml` |

```toml title="config.toml"
[providers.exoticrouter]
type = "openai"
display_name = "ExoticRouter"
base_url = "https://api.exoticrouter.com/v1"
api_key = "sk-er-YOUR-KEY"

[models.anthropic-claude-fable-5-2]
provider = "exoticrouter"
model = "anthropic/claude-fable-5-2"
display_name = "Claude Fable 5.2"
max_context_size = 1000000
capabilities = [
  "thinking",
  "image_in",
  "tool_use",
]

[models.anthropic-claude-haiku-5-5]
provider = "exoticrouter"
model = "anthropic/claude-haiku-5-5"
display_name = "Claude Haiku 5.5"
max_context_size = 1000000
capabilities = [
  "thinking",
  "image_in",
  "tool_use",
]

[models.anthropic-claude-opus-5]
provider = "exoticrouter"
model = "anthropic/claude-opus-5"
display_name = "Claude Opus 5"
max_context_size = 1000000
capabilities = [
  "thinking",
  "image_in",
  "tool_use",
]

[models.anthropic-claude-opus-5-5]
provider = "exoticrouter"
model = "anthropic/claude-opus-5-5"
display_name = "Claude Opus 5.5"
max_context_size = 1000000
capabilities = [
  "thinking",
  "image_in",
  "tool_use",
]

[models.anthropic-claude-sonnet-5]
provider = "exoticrouter"
model = "anthropic/claude-sonnet-5"
display_name = "Claude Sonnet 5"
max_context_size = 1000000
capabilities = [
  "thinking",
  "image_in",
  "tool_use",
]

[models.anthropic-claude-sonnet-5-5]
provider = "exoticrouter"
model = "anthropic/claude-sonnet-5-5"
display_name = "Claude Sonnet 5.5"
max_context_size = 1000000
capabilities = [
  "thinking",
  "image_in",
  "tool_use",
]

[models.openai-gpt-6-1-sol]
provider = "exoticrouter"
model = "openai/gpt-6.1-sol"
display_name = "GPT-6.1 Sol"
max_context_size = 1050000
capabilities = [
  "thinking",
  "image_in",
  "tool_use",
]

[models.openai-gpt-6-2-astra]
provider = "exoticrouter"
model = "openai/gpt-6.2-astra"
display_name = "GPT-6.2 Astra"
max_context_size = 1050000
capabilities = [
  "thinking",
  "image_in",
  "tool_use",
]

[models.openai-gpt-6-2-sol]
provider = "exoticrouter"
model = "openai/gpt-6.2-sol"
display_name = "GPT-6.2 Sol"
max_context_size = 1050000
capabilities = [
  "thinking",
  "image_in",
  "tool_use",
]

[models.360-gpt-6-1-sol]
provider = "exoticrouter"
model = "360/gpt-6.1-sol"
display_name = "gpt-6.1-sol"
max_context_size = 128000
capabilities = [
]
```

如果这个文件已经存在，把这些内容加进去，保留你已有的设置。

## 然后 {#then}

用 `kimi -m anthropic-claude-opus-5-5` 启动。之后可以用 `/model` 切换到 ExoticRouter 的其他模型。

## 安装 Kimi Code {#install}

如果机器上还没有 Kimi Code，这是它自己的安装命令：

| 系统 | 命令 |
| --- | --- |
| macOS | `curl -fsSL https://code.kimi.com/kimi-code/install.sh \| bash` |
| Linux | `curl -fsSL https://code.kimi.com/kimi-code/install.sh \| bash` |
| Windows | `irm https://code.kimi.com/kimi-code/install.ps1 \| iex` |

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=kimi-code)页面会为 Kimi Code 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

| API | 模型 |
| --- | --- |
| OpenAI 兼容 | 模型库里的所有文本模型 |
| Anthropic | Claude 模型 |
| Gemini | Gemini 模型 |

这个设置的说明见 [Kimi Code 自己的文档](https://github.com/MoonshotAI/kimi-code/blob/main/docs/en/configuration/config-files.md)。

## 更多编程智能体 {#more}

- [Claude Code](/zh/integrations/claude-code/)：在终端、IDE 或网页里处理代码库。
- [Codex](/zh/integrations/openai-codex/)：通过编程智能体完成软件工程任务。
- [OpenCode](/zh/integrations/opencode/)：开源编程智能体，可配置模型供应商。
- [Kilo Code](/zh/integrations/kilo/)：开源编程智能体，用来修改和处理代码仓库。
- [Qwen Code](/zh/integrations/qwen-code/)：在终端里运行 Qwen 编程智能体。
- [Gemini CLI](/zh/integrations/gemini-cli/)：把 Google 的 Gemini 智能体带进终端。
