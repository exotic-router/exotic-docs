---
title: "计费与余额"
description: "ExoticRouter 的计费方式：预付费额度、按输入和输出 token 计算的请求价格、token 如何统计、余额不足时的处理，以及余额查询接口。"
head:
  - tag: title
    content: "计费与余额：请求如何计价 | ExoticRouter 文档"
---

额度是预付费的，按请求扣费：没有订阅，也没有月账单。本页说明请求的价格如何计算、余额不足时会发生什么，以及如何查询余额。

## 预付费额度 {#credit}

在控制台的[账单](https://exoticrouter.com/zh/dashboard/billing/)页面充值。账号下的所有密钥共用同一个余额，每个请求在得到回答时从中扣除相应的费用。价格以美元计。

模型的价格在[模型列表](/zh/models/#list)的对应条目里，也在[模型页面](https://exoticrouter.com/zh/models/)上。价格会随市场变动，所以请从列表里读取，不要写死在代码里。

## 请求的价格 {#price}

一个文本请求的费用是：

```text
input tokens  × input_per_mtok  / 1,000,000
+ output tokens × output_per_mtok / 1,000,000
+ per_request
```

- `input_per_mtok` 和 `output_per_mtok` 是模型每百万 token 的价格。
- `per_request` 是每次请求固定加收的金额。很多模型没有这项费用。
- 推理 token 属于输出 token，按输出价格计费。
- 缓存的输入没有单独的价格：模型见过的提示词和新的提示词价格相同。

### 输入如何计数 {#input}

输入 token 由网关统计，对所有模型采用同一种方式，使用 OpenAI 的 `o200k_base` 分词器。提示词里的每个图像、音频或文件块计为 765 个 token。输出 token 采用模型自己的统计。

在 [Chat Completions](/zh/chat-completions/) 接口上，返回的 `usage.prompt_tokens` 就是这个计数，所以返回内容直接显示了计费依据。在 Messages、Responses 和 Gemini 接口上，返回的 `usage` 是模型自己的统计，其中的输入数字可能与计费的数字不同。每个请求的实际费用可以在控制台的[用量](https://exoticrouter.com/zh/dashboard/usage/)页面查看。

### 其他类型的模型

| 类型 | 计价依据 |
| --- | --- |
| 向量嵌入 | 输入 token × `input_per_mtok` |
| 图像 | 每张图收取 `per_request` |
| 视频 | 每个视频收取 `per_request`，完成时扣费 |
| 语音合成 | `input` 的字符数 × `input_per_mtok`（每百万字符） |
| 语音转写 | 模型提供 token 统计时按 token，否则按音频秒数 |

对于图像或视频，请求的规格（尺寸、时长）可能让实际费用低于列表价格；扣除的是实际费用，在没有其他信息时才按列表价格计算。

## 请求开始前预留多少 {#held}

在请求发给模型之前，网关会预留它可能产生的费用：输入、每次请求的固定费用，以及按请求的 `max_tokens` 计算的输出（如果请求没有指定上限，则按 4,096 个 token 计算）。回答完成后，按实际费用扣除，其余部分释放。

- 如果余额足够，请求会按你发送的内容执行。
- 如果余额不够，请求不会被直接拒绝：输出上限会被调低到余额能支付的长度，回答会比较短，并以 `length` 结束。
- 如果余额连输入和至少 16 个输出 token 都付不起，请求会返回 402 `insufficient_balance`，不会发给模型。

图像和视频按请求可能产生的最高费用预留；对于大尺寸图像或较长的视频，这个金额可能高于列表价格，所以账号需要比列表价格略多一些的余额才能发起请求。

:::caution
流式输出不会因为余额不足而被中断。没有设置 `max_tokens` 的请求，输出可能超过预留的 4,096 个 token；这时会按实际用量全额扣费，余额可能变成负数。如果想给单个请求的费用设一个硬上限，请设置 `max_tokens`。
:::

## 哪些情况会扣费 {#charged}

| 发生了什么 | 是否扣费 |
| --- | --- |
| 在产生任何回答之前就返回了错误：400、401、402、404、429、503、504 | 否 |
| 流式输出中途中断 | 是，按输入和已生成的内容扣费 |
| 你在流式输出过程中断开了连接 | 是，按输入和已生成的内容扣费 |
| 你放弃等待一个非流式的回答 | 是，如果模型仍然完成了回答，则全额扣费 |
| 图像或视频生成失败，或未能按时完成 | 否 |

## 查询余额 {#balance}

**GET** `https://api.exoticrouter.com/v1/balance`

```bash title="cURL"
curl https://api.exoticrouter.com/v1/balance \
  -H "Authorization: Bearer $EXOTIC_API_KEY"
```

```python title="Python"
import os, requests

balance = requests.get(
    "https://api.exoticrouter.com/v1/balance",
    headers={"Authorization": f"Bearer {os.environ['EXOTIC_API_KEY']}"},
).json()
print(balance["balance_usd"])
```

```ts title="TypeScript"
const balance = await fetch("https://api.exoticrouter.com/v1/balance", {
  headers: { Authorization: `Bearer ${process.env.EXOTIC_API_KEY}` },
}).then((r) => r.json());
console.log(balance.balance_usd);
```

```json
{ "object": "balance", "balance_usd": 12.5, "currency": "USD" }
```

- 返回的是密钥所属账号的余额：同一账号下的所有密钥看到的数字相同。
- 它比实际消费滞后大约一秒；如果某个请求的用量超过了预留金额，余额可能为负数。
- 调用时需要把密钥放在请求头里，并且会计入密钥的[速率限制](/zh/rate-limits/)。

## 接下来 {#next}

- [速率限制](/zh/rate-limits/)：每个密钥每分钟的请求数。
- [错误](/zh/errors/)：402 是什么样子，以及其他所有状态码。
