---
title: "Gemini CLI"
description: "在 Gemini CLI 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。Gemini API。"
head:
  - tag: title
    content: "Gemini CLI 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

把 Google 的 Gemini 智能体带进终端。用一个 Base URL 和一个密钥，把 Gemini CLI 接到 ExoticRouter：这里是要填的值，以及它们在 Gemini CLI 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `google/gemini-4-neon`，见[模型页面](https://exoticrouter.com/zh/models/) |

## 配置文件 {#config}

这是一个示例，只列了几个模型，密钥用占位符代替。把 `sk-er-YOUR-KEY` 换成你自己的密钥。

`.env` 放在这里：

| 系统 | 路径 |
| --- | --- |
| macOS | `~/.gemini/.env` |
| Linux | `~/.gemini/.env` |
| Windows | `%USERPROFILE%\.gemini\.env` |

```sh title=".env"
GEMINI_API_KEY=sk-er-YOUR-KEY
GOOGLE_GEMINI_BASE_URL=https://api.exoticrouter.com
```

如果这个文件已经存在，把这些内容加进去，保留你已有的设置。

## 然后 {#then}

启动 `gemini`，或者用 `gemini -p "say hi"` 测试一下。如果它问你怎么登录，选择 Gemini API 密钥那一项。

## 安装 Gemini CLI {#install}

如果机器上还没有 Gemini CLI，这是它自己的安装命令：

| 系统 | 命令 |
| --- | --- |
| macOS | `npm install -g @google/gemini-cli` |
| Linux | `npm install -g @google/gemini-cli` |
| Windows | `npm install -g @google/gemini-cli` |

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=gemini-cli)页面会为 Gemini CLI 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

Gemini CLI 使用 Google 的 Gemini API，所以它运行的是 Gemini 模型。

这个设置的说明见 [Gemini CLI 自己的文档](https://geminicli.com/docs/reference/configuration/)。

## 更多编程智能体 {#more}

- [Claude Code](/zh/integrations/claude-code/)：在终端、IDE 或网页里处理代码库。
- [Codex](/zh/integrations/openai-codex/)：通过编程智能体完成软件工程任务。
- [OpenCode](/zh/integrations/opencode/)：开源编程智能体，可配置模型供应商。
- [Kilo Code](/zh/integrations/kilo/)：开源编程智能体，用来修改和处理代码仓库。
- [Qwen Code](/zh/integrations/qwen-code/)：在终端里运行 Qwen 编程智能体。
- [Goose](/zh/integrations/goose/)：可扩展的本地智能体，用于工程工作。
