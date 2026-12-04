---
title: "Amp"
description: "Use Amp with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "Amp setup: base URL and API key | ExoticRouter Docs"
---

Runs a coding agent that navigates and edits a codebase. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Amp.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## In Amp {#steps}

1. Open ampcode.com in your browser, go to Settings, then Model Routing, and press Add Provider.
2. Choose **Connection**: `Custom URL`
3. Paste **Base URL**: `https://api.exoticrouter.com/v1`
4. Choose **API format**: `chat-completions`
5. Paste **API key**: `sk-er-YOUR-KEY`
6. Save it, then press Refresh Models List to load the models.

## Then {#then}

Amp sends the requests from its own servers, and there is no file to write: this is set up in the web settings only. Pick a model such as `anthropic/claude-opus-5-5` in Amp.

## Installing Amp {#install}

If Amp is not on the machine yet, this is its own installer:

| System | Command |
| --- | --- |
| macOS | `curl -fsSL https://ampcode.com/install.sh \| bash` |
| Linux | `curl -fsSL https://ampcode.com/install.sh \| bash` |

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=amp) in the dashboard writes this for Amp with your key and the models that are live today filled in.
:::

## The models it can use {#models}

Amp speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

:::note
Amp lists only the models whose token limits it knows; add the others under Model Metadata Overrides in its web settings.
:::

The setting is described in [Amp's own documentation](https://ampcode.com/docs/customize/model-routing).

## More coding agents {#more}

- [Claude Code](/integrations/claude-code/): Works on a codebase from the terminal, IDE, or web.
- [Codex](/integrations/openai-codex/): Works on software engineering tasks through a coding agent.
- [OpenCode](/integrations/opencode/): Runs an open-source coding agent with configurable model providers.
- [Kilo Code](/integrations/kilo/): Open-source coding agent for editing and working with repositories.
- [Qwen Code](/integrations/qwen-code/): Runs the Qwen coding agent in a terminal.
- [Gemini CLI](/integrations/gemini-cli/): Brings Google's Gemini agent into a terminal.
