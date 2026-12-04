---
title: "Endpoints"
description: "Every ExoticRouter API endpoint: Chat Completions, Anthropic Messages, OpenAI Responses, Gemini, embeddings, images, video and audio, with headers and limits."
head:
  - tag: title
    content: "API endpoints: every path the gateway serves | ExoticRouter Docs"
---

Every path the gateway serves, under `https://api.exoticrouter.com`. Each lab's API is spoken in its own format, so a request written for OpenAI, Anthropic or Google is sent as it is.

## Text {#text}

| Method | Path | Format | Models |
| --- | --- | --- | --- |
| POST | `/v1/chat/completions` | [Chat Completions](/docs/chat-completions/) | Every text model |
| POST | `/v1/messages` | [Anthropic Messages](/docs/messages/) | Every text model (Claude natively) |
| POST | `/v1/responses` | [OpenAI Responses](/docs/responses/) | Every text model (OpenAI natively) |
| POST | `/v1beta/models/{model}:generateContent` | [Gemini](/docs/gemini/) | The Gemini models |
| POST | `/v1beta/models/{model}:streamGenerateContent` | [Gemini](/docs/gemini/), streamed | The Gemini models |

## Images, video, voice and vectors {#media}

| Method | Path | What it does |
| --- | --- | --- |
| POST | `/v1/images/generations` | [Make an image](/docs/images/) |
| POST | `/v1/images/edits` | [Change an image](/docs/images/#edits) |
| POST | `/v1/videos` | [Start a video](/docs/videos/) |
| GET | `/v1/videos/{id}` | [A video's status](/docs/videos/#status) |
| GET | `/v1/videos/{id}/content` | [Download a finished video](/docs/videos/#download) |
| POST | `/v1/audio/speech` | [Text to speech](/docs/audio/) |
| POST | `/v1/audio/transcriptions` | [Speech to text](/docs/audio/#transcriptions) |
| POST | `/v1/embeddings` | [Text to vectors](/docs/embeddings/) |
| GET | `/v1/files/{token}` | A generated image, by the link its answer carried |

## Models and account {#account}

| Method | Path | What it does | Key |
| --- | --- | --- | --- |
| GET | `/v1/models` | [List the live models](/docs/models/#list) | Not needed |
| GET | `/v1/models/{id}` | [One model](/docs/models/#one) | Not needed |
| GET | `/v1/balance` | [The account's balance](/docs/billing/#balance) | Needed |

Every other path needs a [key](/docs/authentication/), except a generated file's link: the link itself is the permission, so anyone who has it can fetch the file.

## What an answer carries {#headers}

| Header | On | What it says |
| --- | --- | --- |
| `x-request-id` | Every answer to a POST | An id for this one request, `req_…` |
| `x-ratelimit-limit-requests` | Answers to a valid key | The key's [requests per minute](/docs/rate-limits/) |
| `x-ratelimit-remaining-requests` | Answers to a valid key | How many requests the key can make right now |
| `retry-after` | 429 and 503 | Seconds to wait before trying again |
| `access-control-allow-origin: *` | Everything | Any origin may read the answer |

Headers a lab's own API would add, such as its rate-limit or organisation headers, are not passed back.

## Limits {#limits}

- A request body may be up to 32 MiB. A larger one answers 413 in plain text.
- A prompt has to fit the model's `context_length`. One that does not answers 400 `context_length_exceeded` before anything is sent to the model.
- There is no limit on requests in flight at once, only on [requests per minute](/docs/rate-limits/).
- Stream anything that takes long. A stream is kept open by the gateway while the model works; a request that waits in silence for minutes can be cut off on the way.

## Not served {#not-served}

The gateway serves the calls that produce an answer. The bookkeeping calls around them are not there and answer 404:

- Message batches.
- Fetching, cancelling or deleting a stored response, and stored chat completions.
- Gemini actions other than `generateContent`, `streamGenerateContent` and `countTokens`.
- Audio translations, image variations, moderations, batches, file uploads and realtime sessions.

### Where next

- [Chat Completions](/docs/chat-completions/): The format every text model answers.
- [Errors](/docs/errors/): What each status means and what to do about it.
