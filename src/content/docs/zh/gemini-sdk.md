---
title: "Gemini SDK"
description: "在 ExoticRouter 上使用 Google 的 Gen AI SDK（google-genai、@google/genai）：设置 Base URL 和 v1beta API 版本，然后调用 Gemini 模型。包括流式输出。"
head:
  - tag: title
    content: "Gemini SDK：Google Gen AI 设置 | ExoticRouter 文档"
---

只要设置两样东西，Google 的 Gen AI SDK 就能配合网关使用：把网关地址设为 Base URL，把 API 版本设为 `v1beta`。它使用 Google 自己的格式，由 Gemini 模型提供服务。

## 安装 {#install}

```python title="Python"
pip install google-genai
```

```ts title="TypeScript"
npm install @google/genai
```

## 把客户端指向网关 {#client}

```python title="Python"
import os
from google import genai
from google.genai import types

client = genai.Client(
    api_key=os.environ["EXOTIC_API_KEY"],
    http_options=types.HttpOptions(
        base_url="https://api.exoticrouter.com",
        api_version="v1beta",
    ),
)

response = client.models.generate_content(
    model="gemini-4-neon",
    contents="Say hello in five words.",
)
print(response.text)
```

```ts title="TypeScript"
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.EXOTIC_API_KEY,
  apiVersion: "v1beta",
  httpOptions: { baseUrl: "https://api.exoticrouter.com" },
});

const response = await ai.models.generateContent({
  model: "gemini-4-neon",
  contents: "Say hello in five words.",
});
console.log(response.text);
```

- Base URL 是不带路径的网关地址。API 版本和其余路径由 SDK 自己拼接。
- 密钥通过 `x-goog-api-key` 发送，网关会从这里读取。

:::caution
一定要设置 API 版本。网关在 `/v1beta` 下提供 Google 的格式，而当前版本的 SDK 默认请求 `v1`；发往 `v1` 的请求会被拒绝。
:::

## 模型 {#models}

这个 API 提供的是 Gemini 模型。按 Google API 的习惯，只写模型名即可：`gemini-4-neon`。返回里的 `modelVersion` 是模型的完整 ID `google/gemini-4-neon`。

其他模型（Claude、GPT、DeepSeek 等）请使用 [OpenAI SDK](/docs/zh/openai-sdk/)：所有文本模型都支持 Chat Completions，包括 Gemini 模型。

## 可以使用的调用 {#calls}

| SDK 调用 | 是否提供 |
| --- | --- |
| `models.generate_content` / `models.generateContent` | 是 |
| `models.generate_content_stream` / `models.generateContentStream` | 是 |
| `models.count_tokens` / `models.countTokens` | 是，由网关估算，免费 |
| `models.embed_content` | 否 |
| `models.list` | 否；请读取网关自己的[模型列表](/docs/zh/models/#list) |
| `文件、缓存、微调、实时会话` | 否 |

请求体会按 SDK 构造的样子原样传给模型：系统指令、工具、思考和生成配置。

## 流式输出 {#streaming}

```python title="Python"
for chunk in client.models.generate_content_stream(
    model="gemini-4-neon",
    contents="Write a haiku about glass.",
):
    print(chunk.text, end="", flush=True)
```

```ts title="TypeScript"
const stream = await ai.models.generateContentStream({
  model: "gemini-4-neon",
  contents: "Write a haiku about glass.",
});
for await (const chunk of stream) {
  process.stdout.write(chunk.text ?? "");
}
```

## 读取环境变量的工具 {#env}

Gemini CLI 以及其他基于 Google SDK 的工具会从环境变量里读取地址和密钥。完整的设置方法见 [Gemini CLI](/docs/zh/integrations/gemini-cli/)。

```sh title="Shell"
export GOOGLE_GEMINI_BASE_URL="https://api.exoticrouter.com"
export GEMINI_API_KEY="sk-er-..."
```

```powershell title="PowerShell"
$env:GOOGLE_GEMINI_BASE_URL = "https://api.exoticrouter.com"
$env:GEMINI_API_KEY = "sk-er-..."
```

## 接下来 {#next}

- [Gemini](/docs/zh/gemini/)：这个 SDK 调用的接口。
- [错误](/docs/zh/errors/)：这个 API 上的错误格式。
