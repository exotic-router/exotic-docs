---
title: "Claude Code"
description: "在 Claude Code 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。Anthropic API。"
head:
  - tag: title
    content: "Claude Code 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

在终端、IDE 或网页里处理代码库。用一个 Base URL 和一个密钥，把 Claude Code 接到 ExoticRouter：这里是要填的值，以及它们在 Claude Code 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

## 配置文件 {#config}

这是一个示例，只列了几个模型，密钥用占位符代替。把 `sk-er-YOUR-KEY` 换成你自己的密钥。

`settings.json` 放在这里：

| 系统 | 路径 |
| --- | --- |
| macOS | `~/.claude/settings.json` |
| Linux | `~/.claude/settings.json` |
| Windows | `%USERPROFILE%\.claude\settings.json` |

```json title="settings.json"
{
  "env": {
    "ANTHROPIC_BASE_URL": "https://api.exoticrouter.com",
    "ANTHROPIC_AUTH_TOKEN": "sk-er-YOUR-KEY",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "claude-opus-5-5",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "claude-sonnet-5-5",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "claude-haiku-5-5",
    "ANTHROPIC_DEFAULT_FABLE_MODEL": "claude-fable-5-2"
  },
  "model": "claude-opus-5-5"
}
```

如果这个文件已经存在，把这些内容加进去，保留你已有的设置。

## 然后 {#then}

启动 `claude`。如果它显示的还是 Claude 订阅，运行一次 `/logout` 再重新启动；`/status` 里应该能看到 ExoticRouter 的地址。

## 安装 Claude Code {#install}

如果机器上还没有 Claude Code，这是它自己的安装命令：

| 系统 | 命令 |
| --- | --- |
| macOS | `curl -fsSL https://claude.ai/install.sh \| bash` |
| Linux | `curl -fsSL https://claude.ai/install.sh \| bash` |
| Windows | `irm https://claude.ai/install.ps1 \| iex` |

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=claude-code)页面会为 Claude Code 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

Claude Code 使用 Anthropic 自己的 API。Claude 模型原生支持，模型库里的其他文本模型经转换后也能用。

这个设置的说明见 [Claude Code 自己的文档](https://code.claude.com/docs/en/llm-gateway)。

## 更多编程智能体 {#more}

- [Codex](/zh/integrations/openai-codex/)：通过编程智能体完成软件工程任务。
- [OpenCode](/zh/integrations/opencode/)：开源编程智能体，可配置模型供应商。
- [Kilo Code](/zh/integrations/kilo/)：开源编程智能体，用来修改和处理代码仓库。
- [Qwen Code](/zh/integrations/qwen-code/)：在终端里运行 Qwen 编程智能体。
- [Gemini CLI](/zh/integrations/gemini-cli/)：把 Google 的 Gemini 智能体带进终端。
- [Goose](/zh/integrations/goose/)：可扩展的本地智能体，用于工程工作。
