---
title: "Deep Agents"
description: "Use Deep Agents with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic API."
head:
  - tag: title
    content: "Deep Agents setup: base URL and API key | ExoticRouter Docs"
---

Runs agents with planning, file access, and delegated tasks. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Deep Agents.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL, OpenAI-compatible API | `https://api.exoticrouter.com/v1` |
| Base URL, Anthropic API | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## Where it goes in Deep Agents {#where}

Deep Agents's own documentation names the setting:

:::note
createDeepAgent({ model: new ChatOpenAI({ model, apiKey, configuration: { baseURL } }) }); Deep Agents Code: base_url and api_key_env under [models.providers.&lt;name>] in ~/.deepagents/config.toml
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |

The setting is described in [Deep Agents's own documentation](https://docs.langchain.com/oss/javascript/integrations/chat/openai).

## More coding agents {#more}

- [Claude Code](/integrations/claude-code/): Works on a codebase from the terminal, IDE, or web.
- [Codex](/integrations/openai-codex/): Works on software engineering tasks through a coding agent.
- [OpenCode](/integrations/opencode/): Runs an open-source coding agent with configurable model providers.
- [Kilo Code](/integrations/kilo/): Open-source coding agent for editing and working with repositories.
- [Qwen Code](/integrations/qwen-code/): Runs the Qwen coding agent in a terminal.
- [Gemini CLI](/integrations/gemini-cli/): Brings Google's Gemini agent into a terminal.
