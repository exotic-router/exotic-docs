---
title: "Crush"
description: "Use Crush with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "Crush setup: base URL and API key | ExoticRouter Docs"
---

Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Crush.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## The config file {#config}

An example with a handful of models and a stand-in for the key. Put your own key where it says `sk-er-YOUR-KEY`.

`exoticrouter.sh` goes here:

| System | Path |
| --- | --- |
| macOS | `~/.config/crush/plugins/exoticrouter.sh` |
| Linux | `~/.config/crush/plugins/exoticrouter.sh` |

```sh title="exoticrouter.sh"
# ExoticRouter for Crush
provider add exoticrouter --name "ExoticRouter" --type completions --base-url "https://api.exoticrouter.com/v1" --api-key "sk-er-YOUR-KEY"
model add exoticrouter/anthropic/claude-fable-5-2 --name "Claude Fable 5.2" --context-window 1000000 --default-max-tokens 64000 --supports-images true
model add exoticrouter/anthropic/claude-haiku-5-5 --name "Claude Haiku 5.5" --context-window 1000000 --default-max-tokens 64000 --supports-images true
model add exoticrouter/anthropic/claude-opus-5 --name "Claude Opus 5" --context-window 1000000 --default-max-tokens 64000 --supports-images true
model add exoticrouter/anthropic/claude-opus-5-5 --name "Claude Opus 5.5" --context-window 1000000 --default-max-tokens 128000 --supports-images true
model add exoticrouter/anthropic/claude-sonnet-5 --name "Claude Sonnet 5" --context-window 1000000 --default-max-tokens 64000 --supports-images true
model add exoticrouter/anthropic/claude-sonnet-5-5 --name "Claude Sonnet 5.5" --context-window 1000000 --default-max-tokens 64000 --supports-images true
model add exoticrouter/openai/gpt-6.1-sol --name "GPT-6.1 Sol" --context-window 1050000 --default-max-tokens 128000 --supports-images true
model add exoticrouter/openai/gpt-6.2-astra --name "GPT-6.2 Astra" --context-window 1050000 --default-max-tokens 128000 --supports-images true
model add exoticrouter/openai/gpt-6.2-sol --name "GPT-6.2 Sol" --context-window 1050000 --default-max-tokens 128000 --supports-images true
model add exoticrouter/360/gpt-6.1-sol --name "gpt-6.1-sol" --context-window 128000 --default-max-tokens 16384
```

## Then {#then}

Start `crush` and open the model picker: the models are listed under ExoticRouter. Crush runs this file each time it starts. On Windows, put the same lines into your `crushrc`.

## Installing Crush {#install}

If Crush is not on the machine yet, this is its own installer:

| System | Command |
| --- | --- |
| macOS | `brew install charmbracelet/tap/crush` |
| Linux | `npm install -g @charmland/crush` |
| Windows | `winget install charmbracelet.crush` |

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=crush) in the dashboard writes this for Crush with your key and the models that are live today filled in.
:::

## The models it can use {#models}

Crush speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [Crush's own documentation](https://github.com/charmbracelet/crush).

## More coding agents {#more}

- [Claude Code](/integrations/claude-code/): Works on a codebase from the terminal, IDE, or web.
- [Codex](/integrations/openai-codex/): Works on software engineering tasks through a coding agent.
- [OpenCode](/integrations/opencode/): Runs an open-source coding agent with configurable model providers.
- [Kilo Code](/integrations/kilo/): Open-source coding agent for editing and working with repositories.
- [Qwen Code](/integrations/qwen-code/): Runs the Qwen coding agent in a terminal.
- [Gemini CLI](/integrations/gemini-cli/): Brings Google's Gemini agent into a terminal.
