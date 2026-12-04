---
title: "Messages"
description: "用 Anthropic Messages API 调用 ExoticRouter 上的 Claude 模型：请求写法、流式事件、哪些请求头会被转发，以及错误的格式。"
head:
  - tag: title
    content: "Messages API：用 Anthropic 原生格式调用 Claude | ExoticRouter 文档"
---

Anthropic 自己的 Messages 格式，适用于 Claude 模型。为 Anthropic API 写的请求会原样传给模型，所以这种格式在这里的用法和 Anthropic 文档里的一致。

**POST** `https://api.exoticrouter.com/v1/messages`

## 请求 {#request}

```bash title="cURL"
curl https://api.exoticrouter.com/v1/messages \
  -H "x-api-key: $EXOTIC_API_KEY" \
  -H "anthropic-version: 2023-06-01" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "anthropic/claude-sonnet-5-5",
    "max_tokens": 400,
    "messages": [{"role": "user", "content": "Why is the sky blue?"}]
  }'
```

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
    messages=[{"role": "user", "content": "Why is the sky blue?"}],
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
  messages: [{ role: "user", content: "Why is the sky blue?" }],
});
console.log(message.content[0].type === "text" ? message.content[0].text : "");
```

Anthropic SDK 填的网关地址不带 `/v1`，路径由它自己拼接。设置方法见 [Anthropic SDK](/docs/zh/anthropic-sdk/)。

## 哪些内容会被转发 {#passed}

- 必须有 `model`。所有文本模型都支持这个接口：Claude 模型原样接收请求，其他模型（`openai/gpt-6.2-astra`、Gemini 或 DeepSeek 模型等）由网关把请求转换成 Chat Completions，再以这种格式返回。网关认得的任何[写法](/docs/zh/models/#ids)都可以，包括 `claude-sonnet-5-5`。
- 对 Claude 模型，请求体的其余部分会原样传给模型，包括网关不认识的字段：`system`、`tools`、`thinking`、`metadata` 等。
- `max_tokens` 是这种格式的必填字段。
- 请求头里，`anthropic-version` 和 `anthropic-beta` 会被转发，还有 `content-type` 和 `accept`。如果没有 `anthropic-version`，网关会使用 `2023-06-01`。其他请求头不会转发。

## 返回内容 {#answer}

```json
{
  "id": "msg_Q4tJ8vK2mN7pR1sW9xYzAb3C",
  "type": "message",
  "role": "assistant",
  "model": "anthropic/claude-sonnet-5-5",
  "content": [
    { "type": "text", "text": "Sunlight is scattered by the air, and blue light is scattered the most." }
  ],
  "stop_reason": "end_turn",
  "stop_sequence": null,
  "usage": { "input_tokens": 14, "output_tokens": 18 }
}
```

- 返回的是 Anthropic 的 message 对象。`model` 是模型的完整 ID，`id` 由网关生成。
- `usage` 是模型自己的统计。[计费](/docs/zh/billing/#input)用的输入 token 数是网关自己的计数，可能与它不同。

## 流式输出 {#streaming}

设置 `"stream": true` 后，回答以 Anthropic 自己的事件形式返回，每个事件都有名称：`message_start`、内容块相关事件、`message_delta`，最后是 `message_stop`。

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

- 模型没有输出时，网关每 15 秒发送一个 `ping` 事件，和 Anthropic API 的行为一样。
- 如果模型在流开始之后出错，流会以一个 `error` 事件结束，不会有 `message_stop`。

## 错误 {#errors}

这个接口的错误采用 Anthropic 的格式，所以 SDK 会抛出它一贯的异常。

```json
{
  "type": "error",
  "error": {
    "type": "not_found_error",
    "message": "The model `claude-unknown` does not exist."
  }
}
```

`type` 与状态码对应：401 是 `authentication_error`，402 是 `billing_error`，429 是 `rate_limit_error`，503 是 `overloaded_error`。如果是模型自己拒绝了请求（比如不接受某个工具 schema），会返回 400 和模型给出的原因。提示词超出模型上下文时，会按 Anthropic 的原文格式说明，并附上具体数字。完整列表见[错误](/docs/zh/errors/)。

:::note
token 计数（`/v1/messages/count_tokens`）由网关自己回答，免费：用网关自己的计数按 Claude 的分词器折算出的估计值。不提供消息批处理接口。
:::

## 接下来 {#next}

- [Anthropic SDK](/docs/zh/anthropic-sdk/)：Python 与 TypeScript，只改 Base URL。
- [Claude Code](/docs/zh/integrations/claude-code/)：使用这种格式的编程智能体。
