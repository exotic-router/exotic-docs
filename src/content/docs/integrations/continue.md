---
title: "Continue"
description: "Use Continue with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "Continue setup: base URL and API key | ExoticRouter Docs"
---

Runs configurable AI checks and coding workflows on repositories. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Continue.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## The config file {#config}

An example with a handful of models and a stand-in for the key. Put your own key where it says `sk-er-YOUR-KEY`.

`config.yaml` goes here:

| System | Path |
| --- | --- |
| macOS | `~/.continue/config.yaml` |
| Linux | `~/.continue/config.yaml` |
| Windows | `%USERPROFILE%\.continue\config.yaml` |

```yaml title="config.yaml"
models:
  - name: "Claude Fable 5.2 (ExoticRouter)"
    provider: openai
    model: anthropic/claude-fable-5-2
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1000000
      maxTokens: 64000
  - name: "Claude Haiku 5.5 (ExoticRouter)"
    provider: openai
    model: anthropic/claude-haiku-5-5
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1000000
      maxTokens: 64000
  - name: "Claude Opus 5 (ExoticRouter)"
    provider: openai
    model: anthropic/claude-opus-5
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1000000
      maxTokens: 64000
  - name: "Claude Opus 5.5 (ExoticRouter)"
    provider: openai
    model: anthropic/claude-opus-5-5
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1000000
      maxTokens: 128000
  - name: "Claude Sonnet 5 (ExoticRouter)"
    provider: openai
    model: anthropic/claude-sonnet-5
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1000000
      maxTokens: 64000
  - name: "Claude Sonnet 5.5 (ExoticRouter)"
    provider: openai
    model: anthropic/claude-sonnet-5-5
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1000000
      maxTokens: 64000
  - name: "GPT-6.1 Sol (ExoticRouter)"
    provider: openai
    model: openai/gpt-6.1-sol
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1050000
      maxTokens: 128000
  - name: "GPT-6.2 Astra (ExoticRouter)"
    provider: openai
    model: openai/gpt-6.2-astra
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1050000
      maxTokens: 128000
  - name: "GPT-6.2 Sol (ExoticRouter)"
    provider: openai
    model: openai/gpt-6.2-sol
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    capabilities:
      - tool_use
      - image_input
    defaultCompletionOptions:
      contextLength: 1050000
      maxTokens: 128000
  - name: "gpt-6.1-sol (ExoticRouter)"
    provider: openai
    model: 360/gpt-6.1-sol
    apiBase: https://api.exoticrouter.com/v1
    apiKey: sk-er-YOUR-KEY
    useResponsesApi: false
    defaultCompletionOptions:
      contextLength: 128000
      maxTokens: 16384
```

## Then {#then}

Open `config.yaml` (the gear in the Continue panel opens it) and put these entries into its `models:` list; if the file has no such list, paste the block as it is. Then pick a model in the Continue chat.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=continue) in the dashboard writes this for Continue with your key and the models that are live today filled in.
:::

## The models it can use {#models}

Continue speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [Continue's own documentation](https://docs.continue.dev/customize/deep-dives/configuration).

## More editors {#more}

- [Cline](/integrations/cline/): Reads and edits project files and runs developer tools through an agent.
- [Zed](/integrations/zed/): Integrates coding agents and editing into a collaborative editor.
- [VS Code](/integrations/vs-code/)
- [JetBrains AI Assistant](/integrations/jetbrains-ai-assistant/): Adds code suggestions and AI chat to JetBrains IDEs.
- [TRAE](/integrations/trae/): AI development environment for planning and editing software.
