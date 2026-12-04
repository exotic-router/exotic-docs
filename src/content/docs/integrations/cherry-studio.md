---
title: "Cherry Studio"
description: "Use Cherry Studio with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible, Anthropic, Gemini API."
head:
  - tag: title
    content: "Cherry Studio setup: base URL and API key | ExoticRouter Docs"
---

Desktop client for chatting with multiple AI providers. Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in Cherry Studio.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL, OpenAI-compatible API | `https://api.exoticrouter.com/v1` |
| Base URL, Anthropic API | `https://api.exoticrouter.com` |
| Base URL, Gemini API | `https://api.exoticrouter.com` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## In Cherry Studio {#steps}

1. Open Settings (the gear icon), then the Model Services tab, and press + Add Provider.
2. Type **Provider Name**: `ExoticRouter`
3. Paste **API Key**: `sk-er-YOUR-KEY`
4. Paste this as the OpenAI endpoint address. Keep the slash at the end. `https://api.exoticrouter.com/v1/`
5. Press Add. Then press Manage (or Get model list) and press + next to the models you want. To add one by hand, type this id. `anthropic/claude-opus-5-5`
6. Turn on the switch at the top right of the provider page.

## Then {#then}

Without the slash at the end, Cherry Studio may call the wrong path. The check button next to the key tests with the last model in the list, so add a model first.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=cherry-studio) in the dashboard writes this for Cherry Studio with your key and the models that are live today filled in.
:::

## The models it can use {#models}

| API | Models |
| --- | --- |
| OpenAI-compatible | Every text model in the catalogue |
| Anthropic | The Claude models |
| Gemini | The Gemini models |

The setting is described in [Cherry Studio's own documentation](https://docs.cherryai.com.cn/docs/en-us/pre-basic/providers/zi-ding-yi-fu-wu-shang).

## More chat apps {#more}

- [Open WebUI](/integrations/open-webui/): Self-hosted chat interface for connecting model backends.
- [SillyTavern](/integrations/sillytavern/)
- [LibreChat](/integrations/librechat/)
- [LobeHub](/integrations/lobehub/): Workspace for building and collaborating with AI agents.
- [AnythingLLM](/integrations/anythingllm/)
- [Jan](/integrations/jan/)
