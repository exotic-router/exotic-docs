---
title: "Aider"
description: "在 Aider 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容 API。"
head:
  - tag: title
    content: "Aider 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

在终端里和模型对话，修改 Git 仓库。用一个 Base URL 和一个密钥，把 Aider 接到 ExoticRouter：这里是要填的值，以及它们在 Aider 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 配置文件 {#config}

这是一个示例，只列了几个模型，密钥用占位符代替。把 `sk-er-YOUR-KEY` 换成你自己的密钥。

`.aider.conf.yml` 放在这里：

| 系统 | 路径 |
| --- | --- |
| macOS | `~/.aider.conf.yml` |
| Linux | `~/.aider.conf.yml` |
| Windows | `%USERPROFILE%\.aider.conf.yml` |

```yaml title=".aider.conf.yml"
openai-api-base: https://api.exoticrouter.com/v1
openai-api-key: sk-er-YOUR-KEY
model: openai/anthropic/claude-opus-5-5
```

如果这个文件已经存在，把这些内容加进去，保留你已有的设置。

## 然后 {#then}

在项目里启动 `aider`：它会使用 `openai/anthropic/claude-opus-5-5`。换别的模型就运行 `aider --model openai/<model id>`；Aider 可能会提示不认识这个模型，不用理会。

## 安装 Aider {#install}

如果机器上还没有 Aider，这是它自己的安装命令：

| 系统 | 命令 |
| --- | --- |
| macOS | `python -m pip install aider-install && aider-install` |
| Linux | `python -m pip install aider-install && aider-install` |
| Windows | `python -m pip install aider-install; aider-install` |

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=aider)页面会为 Aider 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

Aider 使用 OpenAI API，模型库里的每个文本模型都支持：Claude、GPT、Gemini 等等，用各自的 ID 指定。

这个设置的说明见 [Aider 自己的文档](https://aider.chat/docs/llms/openai-compat.html)。

## 更多编程智能体 {#more}

- [Claude Code](/zh/integrations/claude-code/)：在终端、IDE 或网页里处理代码库。
- [Codex](/zh/integrations/openai-codex/)：通过编程智能体完成软件工程任务。
- [OpenCode](/zh/integrations/opencode/)：开源编程智能体，可配置模型供应商。
- [Kilo Code](/zh/integrations/kilo/)：开源编程智能体，用来修改和处理代码仓库。
- [Qwen Code](/zh/integrations/qwen-code/)：在终端里运行 Qwen 编程智能体。
- [Gemini CLI](/zh/integrations/gemini-cli/)：把 Google 的 Gemini 智能体带进终端。
