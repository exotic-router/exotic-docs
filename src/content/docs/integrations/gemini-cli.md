---
title: "Gemini CLI"
description: "Use Gemini CLI with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. Gemini API."
head:
  - tag: title
    content: "Gemini CLI setup: base URL and API key | ExoticRouter Docs"
---

Brings Google's Gemini agent into a terminal. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Gemini CLI.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `google/gemini-4-neon`, from the [models page](https://exoticrouter.com/models/) |

## The config file {#config}

An example with a handful of models and a stand-in for the key. Put your own key where it says `sk-er-YOUR-KEY`.

`.env` goes here:

| System | Path |
| --- | --- |
| macOS | `~/.gemini/.env` |
| Linux | `~/.gemini/.env` |
| Windows | `%USERPROFILE%\.gemini\.env` |

```sh title=".env"
GEMINI_API_KEY=sk-er-YOUR-KEY
GOOGLE_GEMINI_BASE_URL=https://api.exoticrouter.com
```

If the file is there already, add this to it and keep the settings you have.

## Then {#then}

Start `gemini`, or check it with `gemini -p "say hi"`. If it asks how to sign in, choose the Gemini API key.

## Installing Gemini CLI {#install}

If Gemini CLI is not on the machine yet, this is its own installer:

| System | Command |
| --- | --- |
| macOS | `npm install -g @google/gemini-cli` |
| Linux | `npm install -g @google/gemini-cli` |
| Windows | `npm install -g @google/gemini-cli` |

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=gemini-cli) in the dashboard writes this for Gemini CLI with your key and the models that are live today filled in.
:::

## The models it can use {#models}

Gemini CLI speaks Google's Gemini API, so it runs the Gemini models.

The setting is described in [Gemini CLI's own documentation](https://geminicli.com/docs/reference/configuration/).

## More coding agents {#more}

- [Claude Code](/integrations/claude-code/): Works on a codebase from the terminal, IDE, or web.
- [Codex](/integrations/openai-codex/): Works on software engineering tasks through a coding agent.
- [OpenCode](/integrations/opencode/): Runs an open-source coding agent with configurable model providers.
- [Kilo Code](/integrations/kilo/): Open-source coding agent for editing and working with repositories.
- [Qwen Code](/integrations/qwen-code/): Runs the Qwen coding agent in a terminal.
- [Goose](/integrations/goose/): Runs an extensible local agent for engineering work.
