---
title: "LangSmith"
description: "Use LangSmith with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "LangSmith setup: base URL and API key | ExoticRouter Docs"
---

Traces agent runs and evaluates model application outputs. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in LangSmith.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## Where it goes in LangSmith {#where}

LangSmith's own documentation names the setting:

:::note
Playground > Prompt Settings > Model Configuration > Provider: OpenAI Compatible Endpoint > Base URL (API key as a workspace secret)
:::

## The models it can use {#models}

LangSmith speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [LangSmith's own documentation](https://docs.langchain.com/langsmith/custom-openai-compliant-model).

## More evals and tracing {#more}

- [Langfuse](/integrations/langfuse/): Tracks prompts, traces, and evaluations for model applications.
- [Promptfoo](/integrations/promptfoo/): Compares prompts and models using repeatable evaluations.
- [Braintrust](/integrations/braintrust/): Runs experiments, evaluations, and production traces for AI applications.
- [Arize Phoenix](/integrations/arize-phoenix/): Traces and evaluates applications built with language models.
- [Weave](/integrations/weave/): Tracks and evaluates model application calls and outputs.
- [MLflow](/integrations/mlflow/): Manages model experiments, generative AI traces, and evaluations.
