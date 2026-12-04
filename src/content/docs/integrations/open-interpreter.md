---
title: "Open Interpreter"
description: "Use Open Interpreter with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic API."
head:
  - tag: title
    content: "Open Interpreter setup: base URL and API key | ExoticRouter Docs"
---

Runs a terminal coding agent with access to local development tools. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Open Interpreter.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL, OpenAI-compatible API | `https://api.exoticrouter.com/v1` |
| Base URL, Anthropic API | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## The config file {#config}

An example with a handful of models and a stand-in for the key. Put your own key where it says `sk-er-YOUR-KEY`.

`config.toml` goes here:

| System | Path |
| --- | --- |
| macOS | `~/.openinterpreter/config.toml` |
| Linux | `~/.openinterpreter/config.toml` |
| Windows | `%USERPROFILE%\.openinterpreter\config.toml` |

```toml title="config.toml"
[model_providers.exoticrouter]
name = "ExoticRouter"
base_url = "https://api.exoticrouter.com/v1"
experimental_bearer_token = "sk-er-YOUR-KEY"
wire_api = "chat"

[profiles.exoticrouter]
model_provider = "exoticrouter"
model = "anthropic/claude-opus-5-5"
```

If the file is there already, add this to it and keep the settings you have.

## Then {#then}

Start it with `interpreter --profile exoticrouter`. `/model` switches models.

## Installing Open Interpreter {#install}

If Open Interpreter is not on the machine yet, this is its own installer:

| System | Command |
| --- | --- |
| macOS | `curl -fsSL https://www.openinterpreter.com/install \| sh` |
| Linux | `curl -fsSL https://www.openinterpreter.com/install \| sh` |
| Windows | `irm https://www.openinterpreter.com/install.ps1 \| iex` |

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=open-interpreter) in the dashboard writes this for Open Interpreter with your key and the models that are live today filled in.
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |

The setting is described in [Open Interpreter's own documentation](https://www.openinterpreter.com/docs/terminal/config).

## More coding agents {#more}

- [Claude Code](/integrations/claude-code/): Works on a codebase from the terminal, IDE, or web.
- [Codex](/integrations/openai-codex/): Works on software engineering tasks through a coding agent.
- [OpenCode](/integrations/opencode/): Runs an open-source coding agent with configurable model providers.
- [Kilo Code](/integrations/kilo/): Open-source coding agent for editing and working with repositories.
- [Qwen Code](/integrations/qwen-code/): Runs the Qwen coding agent in a terminal.
- [Gemini CLI](/integrations/gemini-cli/): Brings Google's Gemini agent into a terminal.
