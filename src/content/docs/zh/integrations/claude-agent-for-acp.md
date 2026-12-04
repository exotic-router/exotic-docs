---
title: "Claude Agent for ACP"
description: "在 Claude Agent for ACP 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。Anthropic API。"
head:
  - tag: title
    content: "Claude Agent for ACP 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

把 Claude 的智能体运行时接到支持 ACP 的编辑器。用一个 Base URL 和一个密钥，把 Claude Agent for ACP 接到 ExoticRouter：这里是要填的值，以及它们在 Claude Agent for ACP 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

## 在 Claude Agent for ACP 里填在哪里 {#where}

Claude Agent for ACP 自己的文档里，这个设置叫：

:::note
ANTHROPIC_BASE_URL 配合 ANTHROPIC_AUTH_TOKEN（或 ANTHROPIC_API_KEY）；模型用 ANTHROPIC_MODEL 或 /model 指定
:::

## 它能用哪些模型 {#models}

Claude Agent for ACP 使用 Anthropic 自己的 API。Claude 模型原生支持，模型库里的其他文本模型经转换后也能用。

这个设置的说明见 [Claude Agent for ACP 自己的文档](https://code.claude.com/docs/en/llm-gateway-connect)。

## 更多编程智能体 {#more}

- [Claude Code](/zh/integrations/claude-code/)：在终端、IDE 或网页里处理代码库。
- [Codex](/zh/integrations/openai-codex/)：通过编程智能体完成软件工程任务。
- [OpenCode](/zh/integrations/opencode/)：开源编程智能体，可配置模型供应商。
- [Kilo Code](/zh/integrations/kilo/)：开源编程智能体，用来修改和处理代码仓库。
- [Qwen Code](/zh/integrations/qwen-code/)：在终端里运行 Qwen 编程智能体。
- [Gemini CLI](/zh/integrations/gemini-cli/)：把 Google 的 Gemini 智能体带进终端。
