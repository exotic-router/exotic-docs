---
title: "Claude Agent for ACP"
description: "Use Claude Agent for ACP with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. Anthropic API."
head:
  - tag: title
    content: "Claude Agent for ACP setup: base URL and API key | ExoticRouter Docs"
---

Connects Claude's agent runtime to editors that speak ACP. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Claude Agent for ACP.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

## Where it goes in Claude Agent for ACP {#where}

Claude Agent for ACP's own documentation names the setting:

:::note
ANTHROPIC_BASE_URL with ANTHROPIC_AUTH_TOKEN (or ANTHROPIC_API_KEY); model via ANTHROPIC_MODEL or /model
:::

## The models it can use {#models}

Claude Agent for ACP speaks Anthropic's own API. Claude answers on it natively, every other text model in the catalogue through translation.

The setting is described in [Claude Agent for ACP's own documentation](https://code.claude.com/docs/en/llm-gateway-connect).

## More coding agents {#more}

- [Claude Code](/integrations/claude-code/): Works on a codebase from the terminal, IDE, or web.
- [Codex](/integrations/openai-codex/): Works on software engineering tasks through a coding agent.
- [OpenCode](/integrations/opencode/): Runs an open-source coding agent with configurable model providers.
- [Kilo Code](/integrations/kilo/): Open-source coding agent for editing and working with repositories.
- [Qwen Code](/integrations/qwen-code/): Runs the Qwen coding agent in a terminal.
- [Gemini CLI](/integrations/gemini-cli/): Brings Google's Gemini agent into a terminal.
