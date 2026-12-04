---
title: "mini-SWE-agent"
description: "Use mini-SWE-agent with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "mini-SWE-agent setup: base URL and API key | ExoticRouter Docs"
---

Minimal shell-based agent for running software engineering tasks. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in mini-SWE-agent.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## Where it goes in mini-SWE-agent {#where}

mini-SWE-agent's own documentation names the setting:

:::note
model.model_name and model.model_kwargs.api_base (with custom_llm_provider: "openai") in the agent YAML; key via OPENAI_API_KEY (mini-extra config set)
:::

## The models it can use {#models}

mini-SWE-agent speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [mini-SWE-agent's own documentation](https://mini-swe-agent.com/latest/models/local_models/).

## More coding agents {#more}

- [Claude Code](/integrations/claude-code/): Works on a codebase from the terminal, IDE, or web.
- [Codex](/integrations/openai-codex/): Works on software engineering tasks through a coding agent.
- [OpenCode](/integrations/opencode/): Runs an open-source coding agent with configurable model providers.
- [Kilo Code](/integrations/kilo/): Open-source coding agent for editing and working with repositories.
- [Qwen Code](/integrations/qwen-code/): Runs the Qwen coding agent in a terminal.
- [Gemini CLI](/integrations/gemini-cli/): Brings Google's Gemini agent into a terminal.
