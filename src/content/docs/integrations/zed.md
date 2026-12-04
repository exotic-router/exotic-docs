---
title: "Zed"
description: "Use Zed with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic API."
head:
  - tag: title
    content: "Zed setup: base URL and API key | ExoticRouter Docs"
---

Integrates coding agents and editing into a collaborative editor. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Zed.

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

```json title="settings.json"
{
  "language_models": {
    "openai_compatible": {
      "exoticrouter": {
        "api_url": "https://api.exoticrouter.com/v1",
        "available_models": [
          { "name": "anthropic/claude-fable-5-2", "display_name": "Claude Fable 5.2", "max_tokens": 1000000, "max_output_tokens": 64000, "capabilities": { "tools": true, "images": true } },
          { "name": "anthropic/claude-haiku-5-5", "display_name": "Claude Haiku 5.5", "max_tokens": 1000000, "max_output_tokens": 64000, "capabilities": { "tools": true, "images": true } },
          { "name": "anthropic/claude-opus-5", "display_name": "Claude Opus 5", "max_tokens": 1000000, "max_output_tokens": 64000, "capabilities": { "tools": true, "images": true } },
          { "name": "anthropic/claude-opus-5-5", "display_name": "Claude Opus 5.5", "max_tokens": 1000000, "max_output_tokens": 128000, "capabilities": { "tools": true, "images": true } },
          { "name": "anthropic/claude-sonnet-5", "display_name": "Claude Sonnet 5", "max_tokens": 1000000, "max_output_tokens": 64000, "capabilities": { "tools": true, "images": true } },
          { "name": "anthropic/claude-sonnet-5-5", "display_name": "Claude Sonnet 5.5", "max_tokens": 1000000, "max_output_tokens": 64000, "capabilities": { "tools": true, "images": true } },
          { "name": "openai/gpt-6.1-sol", "display_name": "GPT-6.1 Sol", "max_tokens": 1050000, "max_output_tokens": 128000, "capabilities": { "tools": true, "images": true } },
          { "name": "openai/gpt-6.2-astra", "display_name": "GPT-6.2 Astra", "max_tokens": 1050000, "max_output_tokens": 128000, "capabilities": { "tools": true, "images": true } },
          { "name": "openai/gpt-6.2-sol", "display_name": "GPT-6.2 Sol", "max_tokens": 1050000, "max_output_tokens": 128000, "capabilities": { "tools": true, "images": true } },
          { "name": "360/gpt-6.1-sol", "display_name": "gpt-6.1-sol", "max_tokens": 128000, "max_output_tokens": 16384, "capabilities": { "tools": false, "images": false } }
        ]
      }
    }
  }
}
```

## Then {#then}

Open your Zed settings (`zed: open settings file` in the command palette; `~/.config/zed/settings.json` on macOS and Linux, `%APPDATA%\Zed\settings.json` on Windows) and add this inside the top-level braces, next to your other settings. Zed reads the key from the variable `EXOTICROUTER_API_KEY`, so set it to sk-er-YOUR-KEY and start Zed from that shell; or paste the key under Settings, AI, LLM Providers. This step is by hand. Then pick the model in the Agent panel.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=zed) in the dashboard writes this for Zed with your key and the models that are live today filled in.
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |

The setting is described in [Zed's own documentation](https://zed.dev/docs/ai/use-api-access).

## More editors {#more}

- [Cline](/integrations/cline/): Reads and edits project files and runs developer tools through an agent.
- [Continue](/integrations/continue/): Runs configurable AI checks and coding workflows on repositories.
- [VS Code](/integrations/vs-code/)
- [JetBrains AI Assistant](/integrations/jetbrains-ai-assistant/): Adds code suggestions and AI chat to JetBrains IDEs.
- [TRAE](/integrations/trae/): AI development environment for planning and editing software.
