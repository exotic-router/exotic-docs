---
title: "Hermes Agent"
description: "Use Hermes Agent with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic API."
head:
  - tag: title
    content: "Hermes Agent setup: base URL and API key | ExoticRouter Docs"
---

Runs a persistent personal agent with tools, memory, and messaging integrations. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Hermes Agent.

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

`config.yaml` goes here:

| System | Path |
| --- | --- |
| macOS | `~/.hermes/config.yaml` |
| Linux | `~/.hermes/config.yaml` |
| Windows | `%LOCALAPPDATA%\hermes\config.yaml` |

```yaml title="config.yaml"
providers:
  exoticrouter:
    api: https://api.exoticrouter.com/v1
    key_env: EXOTICROUTER_API_KEY
    transport: chat_completions
    default_model: anthropic/claude-opus-5-5
    models:
      "anthropic/claude-fable-5-2":
        context_length: 1000000
        supports_vision: true
      "anthropic/claude-haiku-5-5":
        context_length: 1000000
        supports_vision: true
      "anthropic/claude-opus-5":
        context_length: 1000000
        supports_vision: true
      "anthropic/claude-opus-5-5":
        context_length: 1000000
        supports_vision: true
      "anthropic/claude-sonnet-5":
        context_length: 1000000
        supports_vision: true
      "anthropic/claude-sonnet-5-5":
        context_length: 1000000
        supports_vision: true
      "openai/gpt-6.1-sol":
        context_length: 1050000
        supports_vision: true
      "openai/gpt-6.2-astra":
        context_length: 1050000
        supports_vision: true
      "openai/gpt-6.2-sol":
        context_length: 1050000
        supports_vision: true
      "360/gpt-6.1-sol":
        context_length: 128000
        supports_vision: false
```

If the file is there already, add this to it and keep the settings you have.

`.env` goes here:

| System | Path |
| --- | --- |
| macOS | `~/.hermes/.env` |
| Linux | `~/.hermes/.env` |
| Windows | `%LOCALAPPDATA%\hermes\.env` |

```sh title=".env"
EXOTICROUTER_API_KEY=sk-er-YOUR-KEY
```

If the file is there already, add this to it and keep the settings you have.

## Then {#then}

Choose the provider once with `hermes config set model.provider custom:exoticrouter` and `hermes config set model.default anthropic/claude-opus-5-5`. Then start `hermes`; `/model` switches models.

## Installing Hermes Agent {#install}

If Hermes Agent is not on the machine yet, this is its own installer:

| System | Command |
| --- | --- |
| macOS | `curl -fsSL https://hermes-agent.nousresearch.com/install.sh \| bash` |
| Linux | `curl -fsSL https://hermes-agent.nousresearch.com/install.sh \| bash` |
| Windows | `iex (irm https://hermes-agent.nousresearch.com/install.ps1)` |

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=hermes-agent) in the dashboard writes this for Hermes Agent with your key and the models that are live today filled in.
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |

The setting is described in [Hermes Agent's own documentation](https://hermes-agent.nousresearch.com/docs/integrations/providers).

## More coding agents {#more}

- [Claude Code](/integrations/claude-code/): Works on a codebase from the terminal, IDE, or web.
- [Codex](/integrations/openai-codex/): Works on software engineering tasks through a coding agent.
- [OpenCode](/integrations/opencode/): Runs an open-source coding agent with configurable model providers.
- [Kilo Code](/integrations/kilo/): Open-source coding agent for editing and working with repositories.
- [Qwen Code](/integrations/qwen-code/): Runs the Qwen coding agent in a terminal.
- [Gemini CLI](/integrations/gemini-cli/): Brings Google's Gemini agent into a terminal.
