---
title: "OpenClaw"
description: "Use OpenClaw with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic, Gemini API."
head:
  - tag: title
    content: "OpenClaw setup: base URL and API key | ExoticRouter Docs"
---

Runs a personal agent with tools and messaging-channel access. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in OpenClaw.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL, OpenAI-compatible API | `https://api.exoticrouter.com/v1` |
| Base URL, Anthropic API | `https://api.exoticrouter.com` |
| Base URL, Gemini API | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## The files {#config}

An example with a handful of models and a stand-in for the key. Put your own key where it says `sk-er-YOUR-KEY`.

`.env` goes here:

| System | Path |
| --- | --- |
| macOS | `~/.openclaw/.env` |
| Linux | `~/.openclaw/.env` |
| Windows | `%USERPROFILE%\.openclaw\.env` |

```sh title=".env"
EXOTICROUTER_API_KEY=sk-er-YOUR-KEY
```

If the file is there already, add this to it and keep the settings you have.

```sh title="setup.sh"
openclaw config set models.providers.exoticrouter '{"baseUrl":"https://api.exoticrouter.com/v1","apiKey":"${EXOTICROUTER_API_KEY}","api":"openai-completions","models":[{"id":"anthropic/claude-fable-5-2","name":"Claude Fable 5.2","input":["text","image"],"reasoning":true,"contextWindow":1000000,"maxTokens":64000},{"id":"anthropic/claude-haiku-5-5","name":"Claude Haiku 5.5","input":["text","image"],"reasoning":true,"contextWindow":1000000,"maxTokens":64000},{"id":"anthropic/claude-opus-5","name":"Claude Opus 5","input":["text","image"],"reasoning":true,"contextWindow":1000000,"maxTokens":64000},{"id":"anthropic/claude-opus-5-5","name":"Claude Opus 5.5","input":["text","image"],"reasoning":true,"contextWindow":1000000,"maxTokens":128000},{"id":"anthropic/claude-sonnet-5","name":"Claude Sonnet 5","input":["text","image"],"reasoning":true,"contextWindow":1000000,"maxTokens":64000},{"id":"anthropic/claude-sonnet-5-5","name":"Claude Sonnet 5.5","input":["text","image"],"reasoning":true,"contextWindow":1000000,"maxTokens":64000},{"id":"openai/gpt-6.1-sol","name":"GPT-6.1 Sol","input":["text","image"],"reasoning":true,"contextWindow":1050000,"maxTokens":128000},{"id":"openai/gpt-6.2-astra","name":"GPT-6.2 Astra","input":["text","image"],"reasoning":true,"contextWindow":1050000,"maxTokens":128000},{"id":"openai/gpt-6.2-sol","name":"GPT-6.2 Sol","input":["text","image"],"reasoning":true,"contextWindow":1050000,"maxTokens":128000},{"id":"360/gpt-6.1-sol","name":"gpt-6.1-sol","input":["text"],"contextWindow":128000,"maxTokens":16384}]}' --strict-json --merge
openclaw models set exoticrouter/anthropic/claude-opus-5-5
```

## Then {#then}

Run the two commands in `setup.sh` once: they add the provider to your OpenClaw config and make `exoticrouter/anthropic/claude-opus-5-5` the default model. Then start `openclaw tui`.

## Installing OpenClaw {#install}

If OpenClaw is not on the machine yet, this is its own installer:

| System | Command |
| --- | --- |
| macOS | `curl -fsSL https://openclaw.ai/install.sh \| bash` |
| Linux | `curl -fsSL https://openclaw.ai/install.sh \| bash` |
| Windows | `iwr -useb https://openclaw.ai/install.ps1 \| iex` |

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=openclaw) in the dashboard writes this for OpenClaw with your key and the models that are live today filled in.
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |
| Gemini | The Gemini models |

The setting is described in [OpenClaw's own documentation](https://docs.openclaw.ai/gateway/configuration).

## More coding agents {#more}

- [Claude Code](/integrations/claude-code/): Works on a codebase from the terminal, IDE, or web.
- [Codex](/integrations/openai-codex/): Works on software engineering tasks through a coding agent.
- [OpenCode](/integrations/opencode/): Runs an open-source coding agent with configurable model providers.
- [Kilo Code](/integrations/kilo/): Open-source coding agent for editing and working with repositories.
- [Qwen Code](/integrations/qwen-code/): Runs the Qwen coding agent in a terminal.
- [Gemini CLI](/integrations/gemini-cli/): Brings Google's Gemini agent into a terminal.
