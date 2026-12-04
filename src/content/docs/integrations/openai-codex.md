---
title: "Codex"
description: "Use Codex with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "Codex setup: base URL and API key | ExoticRouter Docs"
---

Works on software engineering tasks through a coding agent. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Codex.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## The config file {#config}

An example with a handful of models and a stand-in for the key. Put your own key where it says `sk-er-YOUR-KEY`.

`exoticrouter.config.toml` goes here:

| System | Path |
| --- | --- |
| macOS | `~/.codex/exoticrouter.config.toml` |
| Linux | `~/.codex/exoticrouter.config.toml` |
| Windows | `%USERPROFILE%\.codex\exoticrouter.config.toml` |

```toml title="exoticrouter.config.toml"
model = "gpt-6.2-astra"
model_provider = "exoticrouter"

[model_providers.exoticrouter]
name = "ExoticRouter"
base_url = "https://api.exoticrouter.com/v1"
wire_api = "responses"
experimental_bearer_token = "sk-er-YOUR-KEY"
```

## Then {#then}

Start it with `codex --profile exoticrouter` (Codex 0.134 or newer). Your own `config.toml` is left as it is.

## Installing Codex {#install}

If Codex is not on the machine yet, this is its own installer:

| System | Command |
| --- | --- |
| macOS | `curl -fsSL https://chatgpt.com/codex/install.sh \| sh` |
| Linux | `curl -fsSL https://chatgpt.com/codex/install.sh \| sh` |
| Windows | `powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 \| iex"` |

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=openai-codex) in the dashboard writes this for Codex with your key and the models that are live today filled in.
:::

## The models it can use {#models}

Codex speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [Codex's own documentation](https://learn.chatgpt.com/docs/config-file/config-advanced).

## More coding agents {#more}

- [Claude Code](/integrations/claude-code/): Works on a codebase from the terminal, IDE, or web.
- [OpenCode](/integrations/opencode/): Runs an open-source coding agent with configurable model providers.
- [Kilo Code](/integrations/kilo/): Open-source coding agent for editing and working with repositories.
- [Qwen Code](/integrations/qwen-code/): Runs the Qwen coding agent in a terminal.
- [Gemini CLI](/integrations/gemini-cli/): Brings Google's Gemini agent into a terminal.
- [Goose](/integrations/goose/): Runs an extensible local agent for engineering work.
