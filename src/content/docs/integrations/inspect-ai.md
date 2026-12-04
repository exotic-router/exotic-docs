---
title: "Inspect AI"
description: "Use Inspect AI with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic, Gemini API."
head:
  - tag: title
    content: "Inspect AI setup: base URL and API key | ExoticRouter Docs"
---

Evaluates model and agent behavior with tasks, solvers, and scorers. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Inspect AI.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL, OpenAI-compatible API | `https://api.exoticrouter.com/v1` |
| Base URL, Anthropic API | `https://api.exoticrouter.com` |
| Base URL, Gemini API | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## Where it goes in Inspect AI {#where}

Inspect AI's own documentation names the setting:

:::note
--model openai-api/&lt;provider>/&lt;model> with &lt;PROVIDER>_BASE_URL and &lt;PROVIDER>_API_KEY (also OPENAI_BASE_URL, ANTHROPIC_BASE_URL, GOOGLE_BASE_URL, --model-base-url)
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |
| Gemini | The Gemini models |

The setting is described in [Inspect AI's own documentation](https://inspect.aisi.org.uk/providers.html).

## More evals and tracing {#more}

- [Langfuse](/docs/integrations/langfuse/): Tracks prompts, traces, and evaluations for model applications.
- [LangSmith](/docs/integrations/langsmith/): Traces agent runs and evaluates model application outputs.
- [Promptfoo](/docs/integrations/promptfoo/): Compares prompts and models using repeatable evaluations.
- [Braintrust](/docs/integrations/braintrust/): Runs experiments, evaluations, and production traces for AI applications.
- [Arize Phoenix](/docs/integrations/arize-phoenix/): Traces and evaluates applications built with language models.
- [Weave](/docs/integrations/weave/): Tracks and evaluates model application calls and outputs.
