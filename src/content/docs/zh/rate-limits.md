---
title: "速率限制"
description: "ExoticRouter 的速率限制：每个 API 密钥每分钟的请求数、突发请求的处理方式、x-ratelimit 响应头，以及如何根据 Retry-After 处理 429。"
head:
  - tag: title
    content: "速率限制：每个密钥每分钟的请求数 | ExoticRouter 文档"
---

每个密钥每分钟可以发出固定数量的请求。除此之外没有其他限制：不限 token，不限并发请求数，也不针对某个模型单独限制。

## 限制 {#limit}

限制以每分钟的请求数计算，每个密钥单独计数。默认值是 120。实际适用于某个密钥的上限会出现在它收到的每个响应的响应头里，所以请从那里读取，不要自行假设。

它的工作方式是不断补充的配额，而不是定时重置的窗口。一段时间没有请求的密钥，可以一次性发出不超过上限的全部请求；之后配额会持续恢复，按每分钟 120 次计算就是每半秒恢复一次。

## 响应头 {#headers}

| 响应头 | 含义 |
| --- | --- |
| `x-ratelimit-limit-requests` | 该密钥的上限，以每分钟的请求数计 |
| `x-ratelimit-remaining-requests` | 该密钥此刻还能发出的请求数 |
| `retry-after` | 出现在 429 响应里：还要等多少秒才能再次请求 |

两个 `x-ratelimit` 响应头会出现在使用有效密钥的响应里，包括错误响应。401 响应里没有，不需要密钥的调用（比如模型列表）里也没有。剩余次数仅供参考：它很接近，但不保证精确到每一次请求。

## 哪些请求会计数 {#counts}

- 使用有效密钥发出的每个请求都会计数：每次调用模型、每次查询余额、每次查询视频状态或下载视频。
- 即使请求随后以 400、402 或 404 失败，也会计数：计数发生在读取请求内容之前。
- 读取模型列表不计数，缺少密钥或密钥无效的请求也不计数。

## 超出限制时 {#over}

超出限制的请求会返回 429，不会扣费。

```text
HTTP/1.1 429 Too Many Requests
retry-after: 1
x-ratelimit-limit-requests: 120
x-ratelimit-remaining-requests: 0
```

```json
{
  "error": {
    "message": "Rate limit exceeded for this API key. Please slow down.",
    "type": "rate_limit_error",
    "param": null,
    "code": "rate_limit_exceeded"
  }
}
```

等待 `retry-after` 指定的秒数后重新发送。OpenAI 和 Anthropic 的 SDK 会自动重试几次，之后才会抛出错误。如果是你自己写的客户端：

```python title="Python"
import os, time, requests

def ask(body, tries=5):
    for _ in range(tries):
        r = requests.post(
            "https://api.exoticrouter.com/v1/chat/completions",
            headers={"Authorization": f"Bearer {os.environ['EXOTIC_API_KEY']}"},
            json=body,
        )
        if r.status_code != 429:
            return r
        time.sleep(int(r.headers.get("retry-after", "1")))
    return r
```

```ts title="TypeScript"
async function ask(body: unknown, tries = 5): Promise<Response> {
  let r!: Response;
  for (let i = 0; i < tries; i++) {
    r = await fetch("https://api.exoticrouter.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.EXOTIC_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    if (r.status !== 429) return r;
    await new Promise((done) => setTimeout(done, Number(r.headers.get("retry-after") ?? 1) * 1000));
  }
  return r;
}
```

:::note
网关返回的 429 始终表示触发了你的密钥自己的限制。模型自身繁忙时不会返回 429：网关会自行重试，仍然失败时返回 503。
:::

## 在限制之内工作 {#more}

- 给每个服务单独一个密钥。限制是按密钥计算的，所以一个繁忙的任务不会拖慢另一个。
- 批量任务请分散发送，不要一次性全部发出：按每分钟 120 次计算，每秒两个请求永远不会触发限制。
- 轮询不要太频繁。查询视频状态每十秒一次就足够了。

## 接下来 {#next}

- [错误](/docs/zh/errors/)：每个状态码的含义，以及怎么处理。
- [计费与余额](/docs/zh/billing/)：请求如何计价。
