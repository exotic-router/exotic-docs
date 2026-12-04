---
title: "mini-SWE-agent"
description: "在 mini-SWE-agent 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容 API。"
head:
  - tag: title
    content: "mini-SWE-agent 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

基于 shell 的极简智能体，用来执行软件工程任务。用一个 Base URL 和一个密钥，把 mini-SWE-agent 接到 ExoticRouter：这里是要填的值，以及它们在 mini-SWE-agent 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 mini-SWE-agent 里填在哪里 {#where}

mini-SWE-agent 自己的文档里，这个设置叫：

:::note
智能体 YAML 里的 model.model_name 和 model.model_kwargs.api_base（配合 custom_llm_provider: "openai"）；密钥用 OPENAI_API_KEY（mini-extra config set）
:::

## 它能用哪些模型 {#models}

mini-SWE-agent 使用 OpenAI API，模型库里的每个文本模型都支持：Claude、GPT、Gemini 等等，用各自的 ID 指定。

这个设置的说明见 [mini-SWE-agent 自己的文档](https://mini-swe-agent.com/latest/models/local_models/)。

## 更多编程智能体 {#more}

- [Claude Code](/zh/integrations/claude-code/)：在终端、IDE 或网页里处理代码库。
- [Codex](/zh/integrations/openai-codex/)：通过编程智能体完成软件工程任务。
- [OpenCode](/zh/integrations/opencode/)：开源编程智能体，可配置模型供应商。
- [Kilo Code](/zh/integrations/kilo/)：开源编程智能体，用来修改和处理代码仓库。
- [Qwen Code](/zh/integrations/qwen-code/)：在终端里运行 Qwen 编程智能体。
- [Gemini CLI](/zh/integrations/gemini-cli/)：把 Google 的 Gemini 智能体带进终端。
