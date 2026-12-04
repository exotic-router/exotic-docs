---
title: "Amp"
description: "在 Amp 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容 API。"
head:
  - tag: title
    content: "Amp 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

能浏览并修改代码库的编程智能体。用一个 Base URL 和一个密钥，把 Amp 接到 ExoticRouter：这里是要填的值，以及它们在 Amp 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 Amp 里 {#steps}

1. 在浏览器里打开 ampcode.com，进入 Settings，再进入 Model Routing，点击 Add Provider。
2. 选择 **Connection**：`Custom URL`
3. 粘贴 **Base URL**：`https://api.exoticrouter.com/v1`
4. 选择 **API format**：`chat-completions`
5. 粘贴 **API key**：`sk-er-YOUR-KEY`
6. 保存，然后点击 Refresh Models List 加载模型。

## 然后 {#then}

Amp 的请求从它自己的服务器发出，没有文件可写：只能在网页设置里完成。然后在 Amp 里选一个模型，例如 `anthropic/claude-opus-5-5`。

## 安装 Amp {#install}

如果机器上还没有 Amp，这是它自己的安装命令：

| 系统 | 命令 |
| --- | --- |
| macOS | `curl -fsSL https://ampcode.com/install.sh \| bash` |
| Linux | `curl -fsSL https://ampcode.com/install.sh \| bash` |

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=amp)页面会为 Amp 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

Amp 使用 OpenAI API，模型库里的每个文本模型都支持：Claude、GPT、Gemini 等等，用各自的 ID 指定。

:::note
Amp 只列出它知道 token 上限的模型；其余模型要在它网页设置的 Model Metadata Overrides 里添加。
:::

这个设置的说明见 [Amp 自己的文档](https://ampcode.com/docs/customize/model-routing)。

## 更多编程智能体 {#more}

- [Claude Code](/zh/integrations/claude-code/)：在终端、IDE 或网页里处理代码库。
- [Codex](/zh/integrations/openai-codex/)：通过编程智能体完成软件工程任务。
- [OpenCode](/zh/integrations/opencode/)：开源编程智能体，可配置模型供应商。
- [Kilo Code](/zh/integrations/kilo/)：开源编程智能体，用来修改和处理代码仓库。
- [Qwen Code](/zh/integrations/qwen-code/)：在终端里运行 Qwen 编程智能体。
- [Gemini CLI](/zh/integrations/gemini-cli/)：把 Google 的 Gemini 智能体带进终端。
