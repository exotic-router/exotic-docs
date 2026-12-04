---
title: "Aider"
description: "Use Aider with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "Aider setup: base URL and API key | ExoticRouter Docs"
---

Edits a Git repository through a terminal conversation with a model. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Aider.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## The config file {#config}

An example with a handful of models and a stand-in for the key. Put your own key where it says `sk-er-YOUR-KEY`.

`.aider.conf.yml` goes here:

| System | Path |
| --- | --- |
| macOS | `~/.aider.conf.yml` |
| Linux | `~/.aider.conf.yml` |
| Windows | `%USERPROFILE%\.aider.conf.yml` |

```yaml title=".aider.conf.yml"
openai-api-base: https://api.exoticrouter.com/v1
openai-api-key: sk-er-YOUR-KEY
model: openai/anthropic/claude-opus-5-5
```

If the file is there already, add this to it and keep the settings you have.

## Then {#then}

Start `aider` in a project: it uses `openai/anthropic/claude-opus-5-5`. For another model run `aider --model openai/<model id>`; Aider may say it does not know the model, which is fine.

## Installing Aider {#install}

If Aider is not on the machine yet, this is its own installer:

| System | Command |
| --- | --- |
| macOS | `python -m pip install aider-install && aider-install` |
| Linux | `python -m pip install aider-install && aider-install` |
| Windows | `python -m pip install aider-install; aider-install` |

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=aider) in the dashboard writes this for Aider with your key and the models that are live today filled in.
:::

## The models it can use {#models}

Aider speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [Aider's own documentation](https://aider.chat/docs/llms/openai-compat.html).

## More coding agents {#more}

- [Claude Code](/integrations/claude-code/): Works on a codebase from the terminal, IDE, or web.
- [Codex](/integrations/openai-codex/): Works on software engineering tasks through a coding agent.
- [OpenCode](/integrations/opencode/): Runs an open-source coding agent with configurable model providers.
- [Kilo Code](/integrations/kilo/): Open-source coding agent for editing and working with repositories.
- [Qwen Code](/integrations/qwen-code/): Runs the Qwen coding agent in a terminal.
- [Gemini CLI](/integrations/gemini-cli/): Brings Google's Gemini agent into a terminal.
