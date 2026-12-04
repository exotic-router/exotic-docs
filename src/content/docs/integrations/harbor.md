---
title: "Harbor"
description: "Use Harbor with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic, Gemini API."
head:
  - tag: title
    content: "Harbor setup: base URL and API key | ExoticRouter Docs"
---

Runs agent evaluations in reproducible task environments. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Harbor.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL, OpenAI-compatible API | `https://api.exoticrouter.com/v1` |
| Base URL, Anthropic API | `https://api.exoticrouter.com` |
| Base URL, Gemini API | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## Where it goes in Harbor {#where}

Harbor's own documentation names the setting:

:::note
harbor run --base-url &lt;url> --api-key-name &lt;ENV_VAR> [--api-format &lt;format>] -m &lt;model> (model_base_url in the job config)
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |
| Gemini | The Gemini models |

The setting is described in [Harbor's own documentation](https://docs.harborframework.com/agents/base-url-management).

## More evals and tracing {#more}

- [Langfuse](/docs/integrations/langfuse/): Tracks prompts, traces, and evaluations for model applications.
- [LangSmith](/docs/integrations/langsmith/): Traces agent runs and evaluates model application outputs.
- [Promptfoo](/docs/integrations/promptfoo/): Compares prompts and models using repeatable evaluations.
- [Braintrust](/docs/integrations/braintrust/): Runs experiments, evaluations, and production traces for AI applications.
- [Arize Phoenix](/docs/integrations/arize-phoenix/): Traces and evaluates applications built with language models.
- [Weave](/docs/integrations/weave/): Tracks and evaluates model application calls and outputs.
