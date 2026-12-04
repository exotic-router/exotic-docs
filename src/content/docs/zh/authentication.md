---
title: "身份验证"
description: "ExoticRouter 的身份验证方式：OpenAI、Anthropic 和 Gemini 的 SDK 把 API 密钥放在哪里，各自用哪个 Base URL，以及密钥被拒绝时返回什么。"
head:
  - tag: title
    content: "身份验证：API 密钥与 Base URL | ExoticRouter 文档"
---

一个密钥，按你的 SDK 原本的方式发送。网关会从各家客户端使用的请求头里读取它，所以除了地址，什么都不用改。

## 你的密钥 {#key}

密钥在 [API 密钥](/zh/dashboard/keys/)页面创建。密钥以 `sk-er-` 开头，属于你的账号：所有密钥用的是同一个余额，所以最好给每个工具或服务器单独建一个密钥，并用它的用途来命名。

- 一个账号最多可以有 50 个密钥。
- 密钥可以停用、重新启用或删除。改动最多需要大约半分钟才会在所有地方生效。
- 每个密钥有自己的[速率限制](/docs/zh/rate-limits/)。

## 密钥放在哪里 {#where}

网关会按下面的顺序，在各家客户端放密钥的位置查找，取第一个找到的。

| 发送方式 | 谁在用 | 哪些接口会读取 |
| --- | --- | --- |
| `Authorization: Bearer <key>` | OpenAI SDK 和大多数工具 | 所有接口 |
| `x-api-key: <key>` | Anthropic SDK | 所有接口 |
| `x-goog-api-key: <key>` | Google 的 SDK | 所有接口 |
| `?key=<key>` | Gemini 风格的 URL | Gemini、Messages、Responses、向量嵌入、图像和语音接口，以及发起视频任务 |

Chat Completions、余额查询，以及查询视频状态或下载视频时不会读取 `?key=`，这些地方请用请求头。如果请求带了 `Authorization` 请求头，就以它为准，其他位置不再查看。

## Base URL {#base-url}

每个 SDK 填的都是网关地址，路径由 SDK 自己拼上去。

| 客户端 | Base URL | 之后它会请求 |
| --- | --- | --- |
| [OpenAI SDK](/docs/zh/openai-sdk/) | `https://api.exoticrouter.com/v1` | `/v1/chat/completions`, `/v1/responses`, `/v1/embeddings`, … |
| [Anthropic SDK](/docs/zh/anthropic-sdk/) | `https://api.exoticrouter.com` | `/v1/messages` |
| [Gemini SDK](/docs/zh/gemini-sdk/) | `https://api.exoticrouter.com` | `/v1beta/models/{model}:generateContent` |

:::note
OpenAI 客户端的地址必须以 `/v1` 结尾。不带它的路径（比如 `/chat/completions`）不提供服务。
:::

## 检查密钥 {#check}

最快的测试方法是查询余额。密钥有效就返回余额，无效则返回 401。

```bash
curl https://api.exoticrouter.com/v1/balance \
  -H "Authorization: Bearer $EXOTIC_API_KEY"
```

```json
{ "object": "balance", "balance_usd": 12.5, "currency": "USD" }
```

## 密钥被拒绝时 {#refused}

| 状态码 | 代码 | 含义 |
| --- | --- | --- |
| 401 | `missing_api_key` | 请求里没有找到密钥。 |
| 401 | `invalid_api_key` | 密钥不存在，或者已被停用、删除。这两种情况的返回完全一样。 |

```json
{
  "error": {
    "message": "Invalid API key.",
    "type": "authentication_error",
    "param": null,
    "code": "invalid_api_key"
  }
}
```

账号没有余额时，密钥仍然有效：请求返回的是 402，不是 401。[错误](/docs/zh/errors/)页面列出了所有状态码。

## 从浏览器调用 {#browser}

网关接受任意来源的请求，所以网页可以直接调用。但写在网页里的密钥，每个访客都能看到：请把密钥放在你的服务器上，从服务器调用网关。模型列表不需要密钥，任何地方都能读取。

## 接下来 {#next}

- [模型与 ID](/docs/zh/models/)：模型怎么命名，怎么列出当前可用的模型。
- [速率限制](/docs/zh/rate-limits/)：每个密钥每分钟的请求数。
