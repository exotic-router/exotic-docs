---
title: "LibreChat"
description: "在 LibreChat 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容 API。"
head:
  - tag: title
    content: "LibreChat 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

用一个 Base URL 和一个密钥，把 LibreChat 接到 ExoticRouter：这里是要填的值，以及它们在 LibreChat 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL | `https://api.exoticrouter.com/v1` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 LibreChat 里 {#steps}

1. LibreChat 没有对应的设置界面。把下面的文件保存为 librechat.yaml，放在项目文件夹里，和 .env 文件放在一起。
2. 在 .env 里加上这一行：`EXOTICROUTER_API_KEY=sk-er-YOUR-KEY`
3. 如果用 Docker，把 docker-compose.override.yml.example 复制为 docker-compose.override.yml，并取消挂载 ./librechat.yaml 那一行的注释。
4. 重启 LibreChat：`docker compose down && docker compose up -d`

## 配置文件 {#config}

这是一个示例，只列了几个模型，密钥用占位符代替。把 `sk-er-YOUR-KEY` 换成你自己的密钥。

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

## 然后 {#then}

开启 fetch 后，LibreChat 会从网关加载完整的模型列表。对这个文件的修改要重启后才生效。

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=librechat)页面会为 LibreChat 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

LibreChat 使用 OpenAI API，模型库里的每个文本模型都支持：Claude、GPT、Gemini 等等，用各自的 ID 指定。

这个设置的说明见 [LibreChat 自己的文档](https://www.librechat.ai/docs/quick_start/custom_endpoints)。

## 更多聊天应用 {#more}

- [Open WebUI](/zh/integrations/open-webui/)：自托管的聊天界面，可以接入各种模型后端。
- [SillyTavern](/zh/integrations/sillytavern/)
- [LobeHub](/zh/integrations/lobehub/)：构建 AI 智能体并与之协作的工作空间。
- [Cherry Studio](/zh/integrations/cherry-studio/)：桌面客户端，可以和多家 AI 供应商的模型聊天。
- [AnythingLLM](/zh/integrations/anythingllm/)
- [Jan](/zh/integrations/jan/)
