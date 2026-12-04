---
title: "快速开始"
description: "创建 ExoticRouter 密钥，用 cURL、Python 或 TypeScript 发出第一个请求。OpenAI、Anthropic 和 Gemini 的 SDK 只要把 Base URL 指向网关就能用。"
head:
  - tag: title
    content: "快速开始：发出第一个请求 | ExoticRouter 文档"
---

一个账号、一个密钥、一个请求。网关说的就是你的 SDK 本来就会的 API，唯一要改的是地址。

## 获取密钥 {#key}

1. [创建账号](https://exoticrouter.com/zh/signup/)。额度是预付费的，没有订阅：在[账单](https://exoticrouter.com/zh/dashboard/billing/)页面充值。
2. 在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面创建一个密钥。
3. 别把密钥写进代码。这些页面里的示例都从环境变量 `EXOTIC_API_KEY` 读取它。

```sh title="Shell"
export EXOTIC_API_KEY="sk-er-..."
```

```powershell title="PowerShell"
$env:EXOTIC_API_KEY = "sk-er-..."
```

## 发出请求 {#request}

这是一个 Chat Completions 请求，大多数工具和 SDK 都说这种格式，模型库里的每个文本模型都能回答。用 OpenAI SDK 时，Base URL 是 `https://api.exoticrouter.com/v1`。

```bash title="cURL"
curl https://api.exoticrouter.com/v1/chat/completions \
  -H "Authorization: Bearer $EXOTIC_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "anthropic/claude-sonnet-5-5",
    "messages": [{"role": "user", "content": "Say hello in five words."}]
  }'
```

```python title="Python"
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://api.exoticrouter.com/v1",
    api_key=os.environ["EXOTIC_API_KEY"],
)

reply = client.chat.completions.create(
    model="anthropic/claude-sonnet-5-5",
    messages=[{"role": "user", "content": "Say hello in five words."}],
)
print(reply.choices[0].message.content)
```

```ts title="TypeScript"
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://api.exoticrouter.com/v1",
  apiKey: process.env.EXOTIC_API_KEY,
});

const reply = await client.chat.completions.create({
  model: "anthropic/claude-sonnet-5-5",
  messages: [{ role: "user", content: "Say hello in five words." }],
});
console.log(reply.choices[0].message.content);
```

模型用它的 ID 来指定，格式是 `厂商/模型`。把 `anthropic/claude-sonnet-5-5` 换成 `openai/gpt-6.2-astra`、`google/gemini-4-neon`，或[模型页面](https://exoticrouter.com/zh/models/)上的任意 ID，同一个请求就会发给那个模型。

## 流式输出 {#stream}

把 `stream` 设为 `true`，回答会以 server-sent events 的形式一段一段到达，和 OpenAI API 的格式完全一样。

```python title="Python"
stream = client.chat.completions.create(
    model="anthropic/claude-sonnet-5-5",
    messages=[{"role": "user", "content": "Write a haiku about glass."}],
    stream=True,
)
for chunk in stream:
    if chunk.choices and chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)
```

```ts title="TypeScript"
const stream = await client.chat.completions.create({
  model: "anthropic/claude-sonnet-5-5",
  messages: [{ role: "user", content: "Write a haiku about glass." }],
  stream: true,
});
for await (const chunk of stream) {
  process.stdout.write(chunk.choices[0]?.delta?.content ?? "");
}
```

```bash title="cURL"
curl -N https://api.exoticrouter.com/v1/chat/completions \
  -H "Authorization: Bearer $EXOTIC_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "anthropic/claude-sonnet-5-5",
    "stream": true,
    "messages": [{"role": "user", "content": "Write a haiku about glass."}]
  }'
```

## 继续用你手上的 SDK {#sdks}

网关也原生支持 Anthropic 和 Google 自己的 API，所以它们的 SDK 同样能用。每个 SDK 都把网关地址作为 Base URL，用的是同一个密钥。

| SDK | Base URL | 模型 |
| --- | --- | --- |
| [OpenAI](/zh/openai-sdk/) | `https://api.exoticrouter.com/v1` | 所有模型 |
| [Anthropic](/zh/anthropic-sdk/) | `https://api.exoticrouter.com` | Claude 模型 |
| [Gemini](/zh/gemini-sdk/) | `https://api.exoticrouter.com` | Gemini 模型 |

:::note
在用编程智能体或编辑器？[集成](/zh/integrations/)里有每个工具的设置方法。
:::

## 接下来 {#next}

- [模型与 ID](/zh/models/)：模型怎么命名，怎么列出当前可用的模型。
- [Chat Completions](/zh/chat-completions/)：工具调用、图像、流式输出，以及这种格式的其余部分。
- [计费与余额](/zh/billing/)：请求如何计价，以及查询余额。
- [错误](/zh/errors/)：每个状态码的含义，以及怎么处理。
