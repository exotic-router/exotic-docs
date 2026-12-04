---
title: "图像"
description: "用 OpenAI 的 Images 格式在 ExoticRouter 上生成和编辑图像：请求写法、链接与 base64 返回、链接的有效期、耗时较长的生成，以及计价。"
head:
  - tag: title
    content: "Images API：生成与编辑图像 | ExoticRouter 文档"
---

根据提示词生成图像，或者修改已有的图像。无论模型来自哪家厂商，格式都是 OpenAI 的 Images API。

**POST** `https://api.exoticrouter.com/v1/images/generations`

## 生成图像 {#request}

```bash title="cURL"
curl https://api.exoticrouter.com/v1/images/generations \
  -H "Authorization: Bearer $EXOTIC_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "openai/gpt-image-2",
    "prompt": "A glass ribbon in violet and amber light, studio photograph"
  }'
```

```python title="Python"
result = client.images.generate(
    model="openai/gpt-image-2",
    prompt="A glass ribbon in violet and amber light, studio photograph",
)
print(result.data[0].url)
```

```ts title="TypeScript"
const result = await client.images.generate({
  model: "openai/gpt-image-2",
  prompt: "A glass ribbon in violet and amber light, studio photograph",
});
console.log(result.data?.[0]?.url);
```

- `model` 必须是图像模型，也就是[模型列表](/docs/zh/models/#list)里 `formats` 包含 `images` 的模型。
- `n` 用来一次请求多张图。请求体的其余部分（比如 `size` 和 `quality`）会原样传给模型；模型是否支持这些参数，取决于模型本身。

## 返回内容 {#answer}

```json
{
  "created": 1796169600,
  "data": [
    { "url": "https://api.exoticrouter.com/v1/files/3fK9…" }
  ]
}
```

每张图以链接的形式返回。如果想直接拿到图片内容，发送 `"response_format": "b64_json"`，图片会以 base64 编码放在 `b64_json` 里。

- 链接不需要密钥：拿到链接的人都能下载图片。请像对待图片本身一样对待它。
- 链接不是用来长期保存的。它在几天内有效，之后就会失效，所以想保留的图片请及时下载。

## 耗时较长的生成 {#slow}

请求会一直保持，直到图像生成完成，有些模型需要几分钟。请给 HTTP 客户端设置足够长的超时时间。

当一张图的生成时间超过大约 80 秒时，网关会提前开始返回以保持连接：状态码是 200，在 JSON 到达之前会先收到空白字符。JSON 解析器会自动跳过这些空白。这也意味着此后发生的失败无法再改变状态码，所以会以 200 的形式返回，响应体是一个 `error` 对象。读取 `data` 之前请先检查有没有 `error`。

```python title="Python"
result = client.images.generate(model="openai/gpt-image-2", prompt="...", timeout=600)
```

```ts title="TypeScript"
const result = await client.images.generate(
  { model: "openai/gpt-image-2", prompt: "..." },
  { timeout: 600_000 },
);
```

## 修改图像 {#edits}

**POST** `https://api.exoticrouter.com/v1/images/edits`

以表单的形式发送图片和提示词。返回内容的格式与生成图像时相同。并非所有图像模型都支持编辑，不支持的模型会拒绝请求。

```bash title="cURL"
curl https://api.exoticrouter.com/v1/images/edits \
  -H "Authorization: Bearer $EXOTIC_API_KEY" \
  -F model="openai/gpt-image-2" \
  -F image="@ribbon.png" \
  -F prompt="Make the light warmer"
```

```python title="Python"
result = client.images.edit(
    model="openai/gpt-image-2",
    image=open("ribbon.png", "rb"),
    prompt="Make the light warmer",
)
print(result.data[0].url)
```

```ts title="TypeScript"
import fs from "node:fs";

const result = await client.images.edit({
  model: "openai/gpt-image-2",
  image: fs.createReadStream("ribbon.png"),
  prompt: "Make the light warmer",
});
console.log(result.data?.[0]?.url);
```

## 费用 {#price}

图像模型在[模型列表](/docs/zh/models/#list)里的 `per_request` 就是每张图的价格。图像生成成功后才会扣费，失败的生成不收费。

:::note
请求开始之前，余额必须能覆盖它可能产生的最高费用；对于大尺寸图像，这个金额可能高于列表价格。实际扣除的是真实费用，不会超过预留的金额。见[计费](/docs/zh/billing/#held)。
:::

## 接下来 {#next}

- [视频](/docs/zh/videos/)：发起视频任务，等待完成，下载结果。
- [错误](/docs/zh/errors/)：包括那些在 200 之后才到达的错误。
