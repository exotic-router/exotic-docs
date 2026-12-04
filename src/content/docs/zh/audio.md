---
title: "语音"
description: "ExoticRouter 上的文本转语音和语音转文本，采用 OpenAI 的语音格式：cURL、Python 和 TypeScript 的请求写法、返回内容，以及各自的计价方式。"
head:
  - tag: title
    content: "Audio API：文本转语音与语音转写 | ExoticRouter 文档"
---

两个采用 OpenAI 语音格式的接口：一个把文本读出来，另一个把说的话写下来。

## 文本转语音 {#speech}

**POST** `https://api.exoticrouter.com/v1/audio/speech`

```bash title="cURL"
curl https://api.exoticrouter.com/v1/audio/speech \
  -H "Authorization: Bearer $EXOTIC_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "openai/gpt-4o-mini-tts",
    "voice": "alloy",
    "input": "The sky is blue because air scatters blue light the most."
  }' \
  -o speech.mp3
```

```python title="Python"
with client.audio.speech.with_streaming_response.create(
    model="openai/gpt-4o-mini-tts",
    voice="alloy",
    input="The sky is blue because air scatters blue light the most.",
) as response:
    response.stream_to_file("speech.mp3")
```

```ts title="TypeScript"
import fs from "node:fs";

const speech = await client.audio.speech.create({
  model: "openai/gpt-4o-mini-tts",
  voice: "alloy",
  input: "The sky is blue because air scatters blue light the most.",
});
fs.writeFileSync("speech.mp3", Buffer.from(await speech.arrayBuffer()));
```

- `model` 必须是语音合成模型，也就是[模型列表](/docs/zh/models/#list)里 `formats` 包含 `speech` 的模型。
- 返回的就是音频本身，边生成边发送，并带有相应的内容类型（MP3 是 `audio/mpeg`）。请求体的其余部分（比如 `voice` 和输出格式）会传给模型。

## 语音转文本 {#transcriptions}

**POST** `https://api.exoticrouter.com/v1/audio/transcriptions`

以表单的形式发送录音，并附上模型。

```bash title="cURL"
curl https://api.exoticrouter.com/v1/audio/transcriptions \
  -H "Authorization: Bearer $EXOTIC_API_KEY" \
  -F model="openai/gpt-4o-mini-transcribe" \
  -F file="@meeting.mp3"
```

```python title="Python"
transcript = client.audio.transcriptions.create(
    model="openai/gpt-4o-mini-transcribe",
    file=open("meeting.mp3", "rb"),
)
print(transcript.text)
```

```ts title="TypeScript"
import fs from "node:fs";

const transcript = await client.audio.transcriptions.create({
  model: "openai/gpt-4o-mini-transcribe",
  file: fs.createReadStream("meeting.mp3"),
});
console.log(transcript.text);
```

```json
{ "text": "Right, shall we start? First on the list is the launch date." }
```

- `model` 必须是转写模型，也就是 `formats` 包含 `transcriptions` 的模型。
- 文件和表单里的其他部分会原样传给模型。如果指定了其他 `response_format`（纯文本或字幕），返回内容就是相应的格式。
- 整个请求（包括录音）最大 32 MiB。

:::note
转写结果是一次性返回的：不支持在表单里设置 `stream=true`。也不提供把语音翻译成英文的接口（`/v1/audio/translations`）。
:::

## 费用 {#price}

- 语音合成按 `input` 的字符数计价：对语音合成模型来说，`input_per_mtok` 是每百万字符的美元价格。
- 转写在模型提供 token 统计时按 token 计价，否则按录音时长（以秒计）计价。
- 如果模型有 `per_request` 费用，每次请求会加收一次。

完整说明见[计费](/docs/zh/billing/)。

## 接下来 {#next}

- [向量嵌入](/docs/zh/embeddings/)：把文本变成向量。
- [OpenAI SDK](/docs/zh/openai-sdk/)：这些示例使用的客户端。
