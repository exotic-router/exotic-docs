---
title: "Mistral Vibe"
description: "Use Mistral Vibe with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic API."
head:
  - tag: title
    content: "Mistral Vibe setup: base URL and API key | ExoticRouter Docs"
---

Runs Mistral's coding assistant from the terminal. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Mistral Vibe.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL, OpenAI-compatible API | `https://api.exoticrouter.com/v1` |
| Base URL, Anthropic API | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## The files {#config}

An example with a handful of models and a stand-in for the key. Put your own key where it says `sk-er-YOUR-KEY`.

`config.toml` goes here:

| System | Path |
| --- | --- |
| macOS | `~/.vibe/config.toml` |
| Linux | `~/.vibe/config.toml` |
| Windows | `%USERPROFILE%\.vibe\config.toml` |

```toml title="config.toml"
[[providers]]
name = "exoticrouter"
api_base = "https://api.exoticrouter.com/v1"
api_key_env_var = "EXOTICROUTER_API_KEY"
api_style = "openai"
backend = "generic"

[[models]]
name = "anthropic/claude-fable-5-2"
provider = "exoticrouter"
alias = "anthropic-claude-fable-5-2"
display_name = "Claude Fable 5.2"
max_context_length = 1000000
max_output_tokens = 64000
supports_images = true

[[models]]
name = "anthropic/claude-haiku-5-5"
provider = "exoticrouter"
alias = "anthropic-claude-haiku-5-5"
display_name = "Claude Haiku 5.5"
max_context_length = 1000000
max_output_tokens = 64000
supports_images = true

[[models]]
name = "anthropic/claude-opus-5"
provider = "exoticrouter"
alias = "anthropic-claude-opus-5"
display_name = "Claude Opus 5"
max_context_length = 1000000
max_output_tokens = 64000
supports_images = true

[[models]]
name = "anthropic/claude-opus-5-5"
provider = "exoticrouter"
alias = "anthropic-claude-opus-5-5"
display_name = "Claude Opus 5.5"
max_context_length = 1000000
max_output_tokens = 128000
supports_images = true

[[models]]
name = "anthropic/claude-sonnet-5"
provider = "exoticrouter"
alias = "anthropic-claude-sonnet-5"
display_name = "Claude Sonnet 5"
max_context_length = 1000000
max_output_tokens = 64000
supports_images = true

[[models]]
name = "anthropic/claude-sonnet-5-5"
provider = "exoticrouter"
alias = "anthropic-claude-sonnet-5-5"
display_name = "Claude Sonnet 5.5"
max_context_length = 1000000
max_output_tokens = 64000
supports_images = true

[[models]]
name = "openai/gpt-6.1-sol"
provider = "exoticrouter"
alias = "openai-gpt-6-1-sol"
display_name = "GPT-6.1 Sol"
max_context_length = 1050000
max_output_tokens = 128000
supports_images = true

[[models]]
name = "openai/gpt-6.2-astra"
provider = "exoticrouter"
alias = "openai-gpt-6-2-astra"
display_name = "GPT-6.2 Astra"
max_context_length = 1050000
max_output_tokens = 128000
supports_images = true

[[models]]
name = "openai/gpt-6.2-sol"
provider = "exoticrouter"
alias = "openai-gpt-6-2-sol"
display_name = "GPT-6.2 Sol"
max_context_length = 1050000
max_output_tokens = 128000
supports_images = true

[[models]]
name = "360/gpt-6.1-sol"
provider = "exoticrouter"
alias = "360-gpt-6-1-sol"
display_name = "gpt-6.1-sol"
max_context_length = 128000
max_output_tokens = 16384
```

If the file is there already, add this to it and keep the settings you have.

`.env` goes here:

| System | Path |
| --- | --- |
| macOS | `~/.vibe/.env` |
| Linux | `~/.vibe/.env` |
| Windows | `%USERPROFILE%\.vibe\.env` |

```sh title=".env"
EXOTICROUTER_API_KEY=sk-er-YOUR-KEY
```

If the file is there already, add this to it and keep the settings you have.

## Then {#then}

Start `vibe` and use `/model` to pick a model. To start with one, set `VIBE_ACTIVE_MODEL` to `anthropic-claude-opus-5-5`.

## Installing Mistral Vibe {#install}

If Mistral Vibe is not on the machine yet, this is its own installer:

| System | Command |
| --- | --- |
| macOS | `curl -LsSf https://mistral.ai/vibe/install.sh \| bash` |
| Linux | `curl -LsSf https://mistral.ai/vibe/install.sh \| bash` |
| Windows | `powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 \| iex"; uv tool install --python 3.14 mistral-vibe` |

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=mistral-vibe) in the dashboard writes this for Mistral Vibe with your key and the models that are live today filled in.
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |

The setting is described in [Mistral Vibe's own documentation](https://docs.mistral.ai/vibe/code/cli/configuration-reference).

## More coding agents {#more}

- [Claude Code](/integrations/claude-code/): Works on a codebase from the terminal, IDE, or web.
- [Codex](/integrations/openai-codex/): Works on software engineering tasks through a coding agent.
- [OpenCode](/integrations/opencode/): Runs an open-source coding agent with configurable model providers.
- [Kilo Code](/integrations/kilo/): Open-source coding agent for editing and working with repositories.
- [Qwen Code](/integrations/qwen-code/): Runs the Qwen coding agent in a terminal.
- [Gemini CLI](/integrations/gemini-cli/): Brings Google's Gemini agent into a terminal.
