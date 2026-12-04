---
title: "模型与 ID"
description: "ExoticRouter 如何命名模型（厂商/模型）、接受哪些简写，以及如何列出当前可用的模型及其价格、上下文窗口和对应的接口。"
head:
  - tag: title
    content: "模型与 ID：命名与列出模型 | ExoticRouter 文档"
---

模型用 ID 来指定，格式是 `厂商/模型`。模型会上线也会下线；网关自己的列表始终反映当前可用的模型，以及每个模型支持哪种 API。

## 模型 ID {#ids}

每个模型有一个 ID：厂商、斜杠、模型名，全部小写。`anthropic/claude-sonnet-5-5`、`openai/gpt-6.2-astra`、`google/gemini-4-neon` 都是 ID。[模型页面](/zh/models/)列出了全部模型和当天的价格。

网关也认得几种简写和旧写法，因为很多工具会这样发送：

| 发送的名称 | 解析为 | 原因 |
| --- | --- | --- |
| `claude-sonnet-5-5` | `anthropic/claude-sonnet-5-5` | 不带厂商的模型名，前提是只有一个模型叫这个名字 |
| `claude-sonnet-5-5-20260101` | `anthropic/claude-sonnet-5-5` | 末尾的日期会被忽略 |
| `claude-sonnet-5.5` | `anthropic/claude-sonnet-5-5` | Claude 的版本号里，点会被当作短横线 |

- ID 区分大小写。
- 名称匹配不到模型，或者匹配到多个模型时，返回 404，代码是 `model_not_found`。
- 变体是独立的模型：名称末尾带 `-thinking` 或 `-max` 的，不会被当成普通版本。
- 无论发送的是哪种写法，返回里的 `model` 始终是完整的 ID。

## 列出模型 {#list}

**GET** `https://api.exoticrouter.com/v1/models`

读取列表不需要密钥，任何来源（包括浏览器）都可以访问。列表按 ID 排序。

默认只列出当前可以回答的文本模型，也就是聊天应用填充模型选择器所需的列表。其他类型加 `?kind=`（`images`、`embeddings`、`speech`、`transcriptions`、`videos` 或 `all`）；只看某个 API 提供的模型加 `?format=`（`messages`、`responses`、`gemini`、`images` 等）。如果请求带有 `anthropic-version` 头（Anthropic 的 SDK 和 Claude Code 都会带），返回的是 Anthropic 的格式，列出 `/v1/messages` 上可用的模型。

```bash title="cURL"
curl https://api.exoticrouter.com/v1/models
```

```python title="Python"
for model in client.models.list():
    print(model.id)
```

```ts title="TypeScript"
for await (const model of client.models.list()) {
  console.log(model.id);
}
```

每一项是一个模型：

```json
{
  "id": "openai/gpt-6.2-astra",
  "object": "model",
  "created": 1796169600,
  "owned_by": "openai",
  "name": "GPT-6.2 Astra",
  "context_length": 1050000,
  "max_output_tokens": 128000,
  "pricing": {
    "input_per_mtok": 0.10368,
    "output_per_mtok": 0.5184,
    "per_request": 0.001337184,
    "currency": "USD"
  },
  "capabilities": { "tools": true, "vision": true, "reasoning": true },
  "formats": ["chat", "responses"]
}
```

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `string` | 作为 `model` 发送的 ID。 |
| `name` | `string` | 模型的常用名称。 |
| `owned_by` | `string` | 厂商：ID 里斜杠之前的部分。 |
| `created` | `integer` | 模型加入模型库的时间，unix 秒。不是厂商的发布日期。 |
| `context_length` | `integer` | 模型能读取的 token 数，提示词和回答合计。非文本模型为 0。 |
| `max_output_tokens` | `integer` | 模型能输出的最长回答。非文本模型为 0。 |
| `pricing` | `object` | `input_per_mtok` 和 `output_per_mtok` 是每百万 token 的美元价格；`per_request` 是每次请求的美元价格，图像模型则是每张图；`currency` 为 `USD`。具体怎么计算见[计费](/docs/zh/billing/)。 |
| `capabilities` | `object` | 三个布尔值：`tools`、`vision`、`reasoning`，表示模型是否支持工具调用、读取图像、先思考再回答。仅供参考，不是保证。 |
| `formats` | `string[]` | 模型支持的 API。见下一节。 |

## 模型对应哪些接口 {#formats}

只有模型的 `formats` 里列出了某个接口，才能在该接口上调用它。在不支持的接口上请求模型会返回 404：“The model … is not available on this endpoint.”

| `formats` 的值 | 接口 |
| --- | --- |
| `chat` | [`POST /v1/chat/completions`](/docs/zh/chat-completions/) |
| `messages` | [`POST /v1/messages`](/docs/zh/messages/) |
| `responses` | [`POST /v1/responses`](/docs/zh/responses/) |
| `gemini` | [`POST /v1beta/models/{model}:generateContent`](/docs/zh/gemini/) |
| `embeddings` | [`POST /v1/embeddings`](/docs/zh/embeddings/) |
| `images` | [`POST /v1/images/generations`](/docs/zh/images/), `/v1/images/edits` |
| `videos` | [`POST /v1/videos`](/docs/zh/videos/) |
| `speech` | [`POST /v1/audio/speech`](/docs/zh/audio/) |
| `transcriptions` | [`POST /v1/audio/transcriptions`](/docs/zh/audio/) |

一般来说，所有文本模型都支持 Chat Completions；Claude 模型还支持 Messages，OpenAI 模型支持 Responses，Gemini 模型支持 Google 自己的格式。图像、视频和语音模型只在各自的接口上提供。这条规律有例外，以模型的 `formats` 为准。

## 单个模型 {#one}

**GET** `https://api.exoticrouter.com/v1/models/{id}`

返回单个模型的同一份信息。ID 可以用网关认得的任何写法，返回的是模型的完整信息，所以也可以用它查出简写对应的完整 ID。

```bash
curl https://api.exoticrouter.com/v1/models/anthropic/claude-sonnet-5-5
```

## 列表是实时的 {#live}

只有当前能提供服务的模型才会出现在列表里。模型下线后，几秒内就会从列表中消失，对它的请求返回 404 `model_not_found`；恢复时也是同样的方式。如果你的程序要让用户选模型，应该读取这个列表，而不是自己维护一份。

:::note
那些会从 OpenAI 兼容地址拉取模型列表的工具，读的就是这个接口，所以它们大多不用额外配置就能显示模型库。
:::

## 接下来 {#next}

- [接口](/docs/zh/endpoints/)：网关提供的全部路径。
- [计费与余额](/docs/zh/billing/)：列表里的价格如何变成实际扣费。
