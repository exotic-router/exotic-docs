---
title: "Anthropic SDK"
description: "在 ExoticRouter 上使用 Anthropic 的 Python 或 TypeScript SDK：设置 base_url 和密钥，或设置 ANTHROPIC_BASE_URL，即可调用 Claude 模型。包括流式输出。"
head:
  - tag: title
    content: "Anthropic SDK：Python 与 TypeScript 设置 | ExoticRouter 文档"
---

只要改掉 Base URL，Anthropic 的 SDK 就能直接配合网关使用。它使用 Messages 格式，由 Claude 模型提供服务。

## 安装 {#install}

```python title="Python"
pip install anthropic
```

```ts title="TypeScript"
npm install @anthropic-ai/sdk
```

## 把客户端指向网关 {#client}

给 SDK 填网关地址时不要带 `/v1`，路径由它自己拼接。

```python title="Python"
import os
from anthropic import Anthropic

client = Anthropic(
    base_url="https://api.exoticrouter.com",
    api_key=os.environ["EXOTIC_API_KEY"],
)

message = client.messages.create(
    model="anthropic/claude-sonnet-5-5",
    max_tokens=400,
    messages=[{"role": "user", "content": "Say hello in five words."}],
)
print(message.content[0].text)
```

```ts title="TypeScript"
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  baseURL: "https://api.exoticrouter.com",
  apiKey: process.env.EXOTIC_API_KEY,
});

const message = await client.messages.create({
  model: "anthropic/claude-sonnet-5-5",
  max_tokens: 400,
  messages: [{ role: "user", content: "Say hello in five words." }],
});
console.log(message.content[0].type === "text" ? message.content[0].text : "");
```

`AsyncAnthropic` 接受同样的两个参数。

## 或者通过环境变量设置 {#env}

SDK 会从两个环境变量里读取 Base URL 和密钥。基于它的工具（包括 Claude Code）读取的也是这两个变量。

```sh title="Shell"
export ANTHROPIC_BASE_URL="https://api.exoticrouter.com"
export ANTHROPIC_API_KEY="sk-er-..."
```

```powershell title="PowerShell"
$env:ANTHROPIC_BASE_URL = "https://api.exoticrouter.com"
$env:ANTHROPIC_API_KEY = "sk-er-..."
```

## 模型 {#models}

所有文本模型都支持这个 API。Claude 模型可以用完整 ID `anthropic/claude-sonnet-5-5`，也可以用 Anthropic 自己的 API 里的名称 `claude-sonnet-5-5`：两者指向同一个模型，返回里会使用完整 ID。

其他模型（`openai/gpt-6.2-astra`、Gemini 或 DeepSeek 模型等）也能在这里调用：网关把请求转换成 Chat Completions，再把回答转换回来，SDK 读起来和读 Claude 的回答一样。如果要用某个模型自己格式里的选项，可以用 [OpenAI SDK](/docs/zh/openai-sdk/) 通过 Chat Completions 调用所有文本模型。

## 可以使用的调用 {#calls}

| SDK 调用 | 是否提供 |
| --- | --- |
| `client.messages.create` | 是 |
| `client.messages.stream` | 是 |
| `client.messages.count_tokens` | 是，由网关估算，免费 |
| `client.messages.batches` | 否 |
| `client.models.list` | 是，列出 `/v1/messages` 上可用的模型 |

- 请求体会按 SDK 构造的样子原样传给模型：系统提示词、工具、思考，以及 Messages 格式的其余部分。
- SDK 发送的 `anthropic-version` 和 `anthropic-beta` 请求头会被转发。
- 错误采用 Anthropic 的格式，所以 SDK 会抛出它自己的异常：401 是 `AuthenticationError`，429 是 `RateLimitError`，依此类推。

## 流式输出 {#streaming}

```python title="Python"
with client.messages.stream(
    model="anthropic/claude-sonnet-5-5",
    max_tokens=400,
    messages=[{"role": "user", "content": "Write a haiku about glass."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
```

```ts title="TypeScript"
const stream = client.messages.stream({
  model: "anthropic/claude-sonnet-5-5",
  max_tokens: 400,
  messages: [{ role: "user", content: "Write a haiku about glass." }],
});
stream.on("text", (text) => process.stdout.write(text));
await stream.finalMessage();
```

:::note
返回里的 `usage` 是模型自己的统计。计费用的是网关自己对输入的计数，两者可能不同。见[计费](/docs/zh/billing/#input)。
:::

## 接下来 {#next}

- [Messages](/docs/zh/messages/)：这个 SDK 调用的接口。
- [Claude Code](/docs/zh/integrations/claude-code/)：设置基于这个 API 的编程智能体。
