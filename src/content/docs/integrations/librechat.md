---
title: "LibreChat"
description: "Use LibreChat with ExoticRouter: the base URL, API key and model id to enter, and where each one goes. OpenAI-compatible API."
head:
  - tag: title
    content: "LibreChat setup: base URL and API key | ExoticRouter Docs"
---

Point it at ExoticRouter with a base URL and a key: here are the values, and where they go in LibreChat.

## What to enter {#values}

| Setting | Value |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API key | Your key, from the [API keys](https://exoticrouter.com/dashboard/keys/) page |
| Model | An id such as `anthropic/claude-sonnet-5-5`, from the [models page](https://exoticrouter.com/models/) |

A tool that adds `/v1` to the address by itself is given `https://api.exoticrouter.com` instead.

## In LibreChat {#steps}

1. LibreChat has no screen for this. Save the file below as librechat.yaml in the project folder, next to your .env file.
2. Add this line to .env: `EXOTICROUTER_API_KEY=sk-er-YOUR-KEY`
3. With Docker, copy docker-compose.override.yml.example to docker-compose.override.yml and uncomment the line that mounts ./librechat.yaml.
4. Restart LibreChat: `docker compose down && docker compose up -d`

## The config file {#config}

An example with a handful of models and a stand-in for the key. Put your own key where it says `sk-er-YOUR-KEY`.

```yaml title="librechat.yaml"
version: 1.3.19
cache: true
endpoints:
  custom:
    - name: 'ExoticRouter'
      apiKey: '${EXOTICROUTER_API_KEY}'
      baseURL: 'https://api.exoticrouter.com/v1'
      models:
        default: ['anthropic/claude-opus-5-5']
        fetch: true
      titleConvo: true
      titleModel: 'current_model'
      modelDisplayLabel: 'ExoticRouter'
```

## Then {#then}

With fetch on, LibreChat loads the full model list from the gateway. Edits to the file only take effect after a restart.

:::note
Signed in? [Setup](https://exoticrouter.com/dashboard/setup/?tool=librechat) in the dashboard writes this for LibreChat with your key and the models that are live today filled in.
:::

## The models it can use {#models}

LibreChat speaks the OpenAI API, which every text model in the catalogue answers: Claude, GPT, Gemini and the rest, each by its id.

The setting is described in [LibreChat's own documentation](https://www.librechat.ai/docs/quick_start/custom_endpoints).

## More chat apps {#more}

- [Open WebUI](/integrations/open-webui/): Self-hosted chat interface for connecting model backends.
- [SillyTavern](/integrations/sillytavern/)
- [LobeHub](/integrations/lobehub/): Workspace for building and collaborating with AI agents.
- [Cherry Studio](/integrations/cherry-studio/): Desktop client for chatting with multiple AI providers.
- [AnythingLLM](/integrations/anythingllm/)
- [Jan](/integrations/jan/)
