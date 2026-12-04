---
title: "Weave"
description: "Use Weave with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "Weave setup: base URL and API key | ExoticRouter Docs"
---

Tracks and evaluates model application calls and outputs. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Weave.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## Where it goes in Weave {#where}

Weave's own documentation names the setting:

:::note
Project > AI Providers (or Playground > Configure providers) > custom runtime: Name, Base URL, Runtime IDs, API key secret
:::

## The models it can use {#models}

Weave speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [Weave's own documentation](https://docs.wandb.ai/weave/guides/tools/custom-runtimes).

## More evals and tracing {#more}

- [Langfuse](/integrations/langfuse/): Tracks prompts, traces, and evaluations for model applications.
- [LangSmith](/integrations/langsmith/): Traces agent runs and evaluates model application outputs.
- [Promptfoo](/integrations/promptfoo/): Compares prompts and models using repeatable evaluations.
- [Braintrust](/integrations/braintrust/): Runs experiments, evaluations, and production traces for AI applications.
- [Arize Phoenix](/integrations/arize-phoenix/): Traces and evaluates applications built with language models.
- [MLflow](/integrations/mlflow/): Manages model experiments, generative AI traces, and evaluations.
