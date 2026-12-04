---
title: "Oh My Pi"
description: "在 Oh My Pi 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容 API。"
head:
  - tag: title
    content: "Oh My Pi 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

用一个 Base URL 和一个密钥，把 Oh My Pi 接到 ExoticRouter：这里是要填的值，以及它们在 Oh My Pi 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 配置文件 {#config}

这是一个示例，只列了几个模型，密钥用占位符代替。把 `sk-er-YOUR-KEY` 换成你自己的密钥。

`models.yml` 放在这里：

| 系统 | 路径 |
| --- | --- |
| macOS | `~/.omp/agent/models.yml` |
| Linux | `~/.omp/agent/models.yml` |
| Windows | `%USERPROFILE%\.omp\agent\models.yml` |

```yaml title="models.yml"
providers:
  exoticrouter:
    baseUrl: https://api.exoticrouter.com/v1
    api: openai-completions
    apiKey: "sk-er-YOUR-KEY"
    authHeader: true
    auth: apiKey
    models:
      - id: "anthropic/claude-fable-5-2"
        name: "Claude Fable 5.2"
        input: [text, image]
        contextWindow: 1000000
        maxTokens: 64000
      - id: "anthropic/claude-haiku-5-5"
        name: "Claude Haiku 5.5"
        input: [text, image]
        contextWindow: 1000000
        maxTokens: 64000
      - id: "anthropic/claude-opus-5"
        name: "Claude Opus 5"
        input: [text, image]
        contextWindow: 1000000
        maxTokens: 64000
      - id: "anthropic/claude-opus-5-5"
        name: "Claude Opus 5.5"
        input: [text, image]
        contextWindow: 1000000
        maxTokens: 128000
      - id: "anthropic/claude-sonnet-5"
        name: "Claude Sonnet 5"
        input: [text, image]
        contextWindow: 1000000
        maxTokens: 64000
      - id: "anthropic/claude-sonnet-5-5"
        name: "Claude Sonnet 5.5"
        input: [text, image]
        contextWindow: 1000000
        maxTokens: 64000
      - id: "openai/gpt-6.1-sol"
        name: "GPT-6.1 Sol"
        input: [text, image]
        contextWindow: 1050000
        maxTokens: 128000
      - id: "openai/gpt-6.2-astra"
        name: "GPT-6.2 Astra"
        input: [text, image]
        contextWindow: 1050000
        maxTokens: 128000
      - id: "openai/gpt-6.2-sol"
        name: "GPT-6.2 Sol"
        input: [text, image]
        contextWindow: 1050000
        maxTokens: 128000
      - id: "360/gpt-6.1-sol"
        name: "gpt-6.1-sol"
        contextWindow: 128000
        maxTokens: 16384
```

如果这个文件已经存在，把这些内容加进去，保留你已有的设置。

## 然后 {#then}

启动 `omp`，打开 `/model`，在 exoticrouter 下面选一个模型。想直接用某个模型启动，运行 `omp --model exoticrouter/anthropic/claude-opus-5-5`。

## 安装 Oh My Pi {#install}

如果机器上还没有 Oh My Pi，这是它自己的安装命令：

| 系统 | 命令 |
| --- | --- |
| macOS | `curl -fsSL https://omp.sh/install \| sh` |
| Linux | `curl -fsSL https://omp.sh/install \| sh` |
| Windows | `irm https://omp.sh/install.ps1 \| iex` |

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=oh-my-pi)页面会为 Oh My Pi 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

Oh My Pi 使用 OpenAI API，模型库里的每个文本模型都支持：Claude、GPT、Gemini 等等，用各自的 ID 指定。

这个设置的说明见 [Oh My Pi 自己的文档](https://github.com/can1357/oh-my-pi/blob/main/docs/models.md)。

## 更多编程智能体 {#more}

- [Claude Code](/zh/integrations/claude-code/)：在终端、IDE 或网页里处理代码库。
- [Codex](/zh/integrations/openai-codex/)：通过编程智能体完成软件工程任务。
- [OpenCode](/zh/integrations/opencode/)：开源编程智能体，可配置模型供应商。
- [Kilo Code](/zh/integrations/kilo/)：开源编程智能体，用来修改和处理代码仓库。
- [Qwen Code](/zh/integrations/qwen-code/)：在终端里运行 Qwen 编程智能体。
- [Gemini CLI](/zh/integrations/gemini-cli/)：把 Google 的 Gemini 智能体带进终端。
