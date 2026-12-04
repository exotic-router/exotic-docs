---
title: "EleutherAI LM Evaluation Harness"
description: "Use EleutherAI LM Evaluation Harness with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "EleutherAI LM Evaluation Harness setup: base URL and API key | ExoticRouter Docs"
---

Runs language-model benchmarks through a common evaluation interface. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in EleutherAI LM Evaluation Harness.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## Where it goes in EleutherAI LM Evaluation Harness {#where}

EleutherAI LM Evaluation Harness's own documentation names the setting:

:::note
--model local-chat-completions --model_args model=&lt;id>,base_url=&lt;url> (key from OPENAI_API_KEY)
:::

## The models it can use {#models}

EleutherAI LM Evaluation Harness speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [EleutherAI LM Evaluation Harness's own documentation](https://github.com/EleutherAI/lm-evaluation-harness/blob/main/README.md).

## More evals and tracing {#more}

- [Langfuse](/integrations/langfuse/): Tracks prompts, traces, and evaluations for model applications.
- [LangSmith](/integrations/langsmith/): Traces agent runs and evaluates model application outputs.
- [Promptfoo](/integrations/promptfoo/): Compares prompts and models using repeatable evaluations.
- [Braintrust](/integrations/braintrust/): Runs experiments, evaluations, and production traces for AI applications.
- [Arize Phoenix](/integrations/arize-phoenix/): Traces and evaluates applications built with language models.
- [Weave](/integrations/weave/): Tracks and evaluates model application calls and outputs.
