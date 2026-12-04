---
title: "Crush"
description: "在 Crush 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容 API。"
head:
  - tag: title
    content: "Crush 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

用一个 Base URL 和一个密钥，把 Crush 接到 ExoticRouter：这里是要填的值，以及它们在 Crush 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 配置文件 {#config}

这是一个示例，只列了几个模型，密钥用占位符代替。把 `sk-er-YOUR-KEY` 换成你自己的密钥。

`exoticrouter.sh` 放在这里：

| 系统 | 路径 |
| --- | --- |
| macOS | `~/.config/crush/plugins/exoticrouter.sh` |
| Linux | `~/.config/crush/plugins/exoticrouter.sh` |

```sh title="exoticrouter.sh"
# ExoticRouter for Crush
provider add exoticrouter --name "ExoticRouter" --type completions --base-url "https://api.exoticrouter.com/v1" --api-key "sk-er-YOUR-KEY"
model add exoticrouter/anthropic/claude-fable-5-2 --name "Claude Fable 5.2" --context-window 1000000 --default-max-tokens 64000 --supports-images true
model add exoticrouter/anthropic/claude-haiku-5-5 --name "Claude Haiku 5.5" --context-window 1000000 --default-max-tokens 64000 --supports-images true
model add exoticrouter/anthropic/claude-opus-5 --name "Claude Opus 5" --context-window 1000000 --default-max-tokens 64000 --supports-images true
model add exoticrouter/anthropic/claude-opus-5-5 --name "Claude Opus 5.5" --context-window 1000000 --default-max-tokens 128000 --supports-images true
model add exoticrouter/anthropic/claude-sonnet-5 --name "Claude Sonnet 5" --context-window 1000000 --default-max-tokens 64000 --supports-images true
model add exoticrouter/anthropic/claude-sonnet-5-5 --name "Claude Sonnet 5.5" --context-window 1000000 --default-max-tokens 64000 --supports-images true
model add exoticrouter/openai/gpt-6.1-sol --name "GPT-6.1 Sol" --context-window 1050000 --default-max-tokens 128000 --supports-images true
model add exoticrouter/openai/gpt-6.2-astra --name "GPT-6.2 Astra" --context-window 1050000 --default-max-tokens 128000 --supports-images true
model add exoticrouter/openai/gpt-6.2-sol --name "GPT-6.2 Sol" --context-window 1050000 --default-max-tokens 128000 --supports-images true
model add exoticrouter/360/gpt-6.1-sol --name "gpt-6.1-sol" --context-window 128000 --default-max-tokens 16384
```

## 然后 {#then}

启动 `crush`，打开模型选择器：模型列在 ExoticRouter 下面。Crush 每次启动都会运行这个文件。在 Windows 上，把同样的几行写进你的 `crushrc`。

## 安装 Crush {#install}

如果机器上还没有 Crush，这是它自己的安装命令：

| 系统 | 命令 |
| --- | --- |
| macOS | `brew install charmbracelet/tap/crush` |
| Linux | `npm install -g @charmland/crush` |
| Windows | `winget install charmbracelet.crush` |

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=crush)页面会为 Crush 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

Crush 使用 OpenAI API，模型库里的每个文本模型都支持：Claude、GPT、Gemini 等等，用各自的 ID 指定。

这个设置的说明见 [Crush 自己的文档](https://github.com/charmbracelet/crush)。

## 更多编程智能体 {#more}

- [Claude Code](/zh/integrations/claude-code/)：在终端、IDE 或网页里处理代码库。
- [Codex](/zh/integrations/openai-codex/)：通过编程智能体完成软件工程任务。
- [OpenCode](/zh/integrations/opencode/)：开源编程智能体，可配置模型供应商。
- [Kilo Code](/zh/integrations/kilo/)：开源编程智能体，用来修改和处理代码仓库。
- [Qwen Code](/zh/integrations/qwen-code/)：在终端里运行 Qwen 编程智能体。
- [Gemini CLI](/zh/integrations/gemini-cli/)：把 Google 的 Gemini 智能体带进终端。
