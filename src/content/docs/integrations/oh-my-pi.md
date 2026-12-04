---
title: "Oh My Pi"
description: "Use Oh My Pi with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "Oh My Pi setup: base URL and API key | ExoticRouter Docs"
---

Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Oh My Pi.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## The config file {#config}

An example with a handful of models and a stand-in for the key. Put your own key where it says `sk-er-YOUR-KEY`.

`models.yml` goes here:

| System | Path |
| --- | --- |
| macOS | `~/.omp/agent/models.yml` |
| Linux | `~/.omp/agent/models.yml` |
| Windows | `%USERPROFILE%\.omp\agent\models.yml` |

```yaml title="models.yml"
providers:
  exoticrouter:
    baseUrl: https://api.exoticrouter.com/v1
    api: openai-completions
    apiKey: "sk-er-YOUR-KEY"
    authHeader: true
    auth: apiKey
    models:
      - id: "anthropic/claude-fable-5-2"
        name: "Claude Fable 5.2"
        input: [text, image]
        contextWindow: 1000000
        maxTokens: 64000
      - id: "anthropic/claude-haiku-5-5"
        name: "Claude Haiku 5.5"
        input: [text, image]
        contextWindow: 1000000
        maxTokens: 64000
      - id: "anthropic/claude-opus-5"
        name: "Claude Opus 5"
        input: [text, image]
        contextWindow: 1000000
        maxTokens: 64000
      - id: "anthropic/claude-opus-5-5"
        name: "Claude Opus 5.5"
        input: [text, image]
        contextWindow: 1000000
        maxTokens: 128000
      - id: "anthropic/claude-sonnet-5"
        name: "Claude Sonnet 5"
        input: [text, image]
        contextWindow: 1000000
        maxTokens: 64000
      - id: "anthropic/claude-sonnet-5-5"
        name: "Claude Sonnet 5.5"
        input: [text, image]
        contextWindow: 1000000
        maxTokens: 64000
      - id: "openai/gpt-6.1-sol"
        name: "GPT-6.1 Sol"
        input: [text, image]
        contextWindow: 1050000
        maxTokens: 128000
      - id: "openai/gpt-6.2-astra"
        name: "GPT-6.2 Astra"
        input: [text, image]
        contextWindow: 1050000
        maxTokens: 128000
      - id: "openai/gpt-6.2-sol"
        name: "GPT-6.2 Sol"
        input: [text, image]
        contextWindow: 1050000
        maxTokens: 128000
      - id: "360/gpt-6.1-sol"
        name: "gpt-6.1-sol"
        contextWindow: 128000
        maxTokens: 16384
```

If the file is there already, add this to it and keep the settings you have.

## Then {#then}

Start `omp`, open `/model` and pick a model listed under exoticrouter. To start with one, run `omp --model exoticrouter/anthropic/claude-opus-5-5`.

## Installing Oh My Pi {#install}

If Oh My Pi is not on the machine yet, this is its own installer:

| System | Command |
| --- | --- |
| macOS | `curl -fsSL https://omp.sh/install \| sh` |
| Linux | `curl -fsSL https://omp.sh/install \| sh` |
| Windows | `irm https://omp.sh/install.ps1 \| iex` |

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=oh-my-pi) in the dashboard writes this for Oh My Pi with your key and the models that are live today filled in.
:::

## The models it can use {#models}

Oh My Pi speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [Oh My Pi's own documentation](https://github.com/can1357/oh-my-pi/blob/main/docs/models.md).

## More coding agents {#more}

- [Claude Code](/integrations/claude-code/): Works on a codebase from the terminal, IDE, or web.
- [Codex](/integrations/openai-codex/): Works on software engineering tasks through a coding agent.
- [OpenCode](/integrations/opencode/): Runs an open-source coding agent with configurable model providers.
- [Kilo Code](/integrations/kilo/): Open-source coding agent for editing and working with repositories.
- [Qwen Code](/integrations/qwen-code/): Runs the Qwen coding agent in a terminal.
- [Gemini CLI](/integrations/gemini-cli/): Brings Google's Gemini agent into a terminal.
