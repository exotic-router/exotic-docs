---
title: "接口"
description: "ExoticRouter 的完整 API 接口列表：Chat Completions、Anthropic Messages、OpenAI Responses、Gemini、向量嵌入、图像、视频和语音，以及每个响应携带的响应头。"
head:
  - tag: title
    content: "API 接口：网关提供的全部路径 | ExoticRouter 文档"
---

网关提供的全部路径，都在 `https://api.exoticrouter.com` 之下。各家厂商的 API 都以其原生格式提供，所以为 OpenAI、Anthropic 或 Google 写的请求可以原样发送。

## 文本 {#text}

| 方法 | 路径 | 格式 | 模型 |
| --- | --- | --- | --- |
| POST | `/v1/chat/completions` | [Chat Completions](/docs/zh/chat-completions/) | 所有文本模型 |
| POST | `/v1/messages` | [Anthropic Messages](/docs/zh/messages/) | 所有文本模型（Claude 为原生） |
| POST | `/v1/responses` | [OpenAI Responses](/docs/zh/responses/) | 所有文本模型（OpenAI 为原生） |
| POST | `/v1beta/models/{model}:generateContent` | [Gemini](/docs/zh/gemini/) | Gemini 模型 |
| POST | `/v1beta/models/{model}:streamGenerateContent` | [Gemini](/docs/zh/gemini/)，流式 | Gemini 模型 |

## 图像、视频、语音与向量 {#media}

| 方法 | 路径 | 作用 |
| --- | --- | --- |
| POST | `/v1/images/generations` | [生成图像](/docs/zh/images/) |
| POST | `/v1/images/edits` | [修改图像](/docs/zh/images/#edits) |
| POST | `/v1/videos` | [发起视频任务](/docs/zh/videos/) |
| GET | `/v1/videos/{id}` | [视频任务状态](/docs/zh/videos/#status) |
| GET | `/v1/videos/{id}/content` | [下载生成好的视频](/docs/zh/videos/#download) |
| POST | `/v1/audio/speech` | [文本转语音](/docs/zh/audio/) |
| POST | `/v1/audio/transcriptions` | [语音转文本](/docs/zh/audio/#transcriptions) |
| POST | `/v1/embeddings` | [文本转向量](/docs/zh/embeddings/) |
| GET | `/v1/files/{token}` | 通过响应里给出的链接获取生成的图像 |

## 模型与账号 {#account}

| 方法 | 路径 | 作用 | 密钥 |
| --- | --- | --- | --- |
| GET | `/v1/models` | [列出当前可用的模型](/docs/zh/models/#list) | 不需要 |
| GET | `/v1/models/{id}` | [单个模型](/docs/zh/models/#one) | 不需要 |
| GET | `/v1/balance` | [账号余额](/docs/zh/billing/#balance) | 需要 |

其他路径都需要[密钥](/docs/zh/authentication/)，生成文件的链接除外：链接本身就是凭证，拿到链接的人都能下载文件。

## 响应携带的信息 {#headers}

| 响应头 | 出现在 | 含义 |
| --- | --- | --- |
| `x-request-id` | 所有 POST 请求的响应 | 这次请求的 ID，`req_…` |
| `x-ratelimit-limit-requests` | 使用有效密钥的响应 | 该密钥[每分钟的请求数上限](/docs/zh/rate-limits/) |
| `x-ratelimit-remaining-requests` | 使用有效密钥的响应 | 该密钥此刻还能发出的请求数 |
| `retry-after` | 429 和 503 | 重试前需要等待的秒数 |
| `access-control-allow-origin: *` | 所有响应 | 任意来源都可以读取响应 |

各家厂商自己的 API 会附带的响应头（比如它们的速率限制或组织信息）不会返回。

## 限制 {#limits}

- 请求体最大 32 MiB。超过后返回 413，内容是纯文本。
- 提示词必须在模型的 `context_length` 之内。超出时，在发给模型之前就会返回 400 `context_length_exceeded`。
- 同时进行的请求数没有限制，只限制[每分钟的请求数](/docs/zh/rate-limits/)。
- 耗时长的请求请使用流式输出。模型工作期间，网关会保持流式连接；而一个长时间没有任何数据的请求，可能会在途中被断开。

## 不提供的接口 {#not-served}

网关只提供能产生回答的调用。围绕它们的辅助调用并不存在，会返回 404：

- 消息批处理。
- 获取、取消或删除已存储的 response，以及已存储的 chat completion。
- `generateContent`、`streamGenerateContent` 和 `countTokens` 之外的 Gemini 操作。
- 语音翻译、图像变体、内容审核、批处理、文件上传和实时会话。

### 接下来

- [Chat Completions](/docs/zh/chat-completions/)：所有文本模型都支持的格式。
- [错误](/docs/zh/errors/)：每个状态码的含义，以及怎么处理。
