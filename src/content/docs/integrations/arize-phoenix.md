---
title: "Arize Phoenix"
description: "Use Arize Phoenix with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic API."
head:
  - tag: title
    content: "Arize Phoenix setup: base URL and API key | ExoticRouter Docs"
---

Traces and evaluates applications built with language models. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Arize Phoenix.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL, OpenAI-compatible API | `https://api.exoticrouter.com/v1` |
| Base URL, Anthropic API | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## Where it goes in Arize Phoenix {#where}

Arize Phoenix's own documentation names the setting:

:::note
Playground model config: base URL (or server env OPENAI_BASE_URL with OPENAI_API_KEY); Settings > Custom AI Providers for a named provider with its own key and base URL
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |

The setting is described in [Arize Phoenix's own documentation](https://arize.com/docs/phoenix/prompt-engineering/how-to-prompts/configure-ai-providers).

## More evals and tracing {#more}

- [Langfuse](/integrations/langfuse/): Tracks prompts, traces, and evaluations for model applications.
- [LangSmith](/integrations/langsmith/): Traces agent runs and evaluates model application outputs.
- [Promptfoo](/integrations/promptfoo/): Compares prompts and models using repeatable evaluations.
- [Braintrust](/integrations/braintrust/): Runs experiments, evaluations, and production traces for AI applications.
- [Weave](/integrations/weave/): Tracks and evaluates model application calls and outputs.
- [MLflow](/integrations/mlflow/): Manages model experiments, generative AI traces, and evaluations.
