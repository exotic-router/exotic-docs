---
title: "LiteLLM proxy"
description: "在 LiteLLM proxy 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容、Anthropic API。"
head:
  - tag: title
    content: "LiteLLM proxy 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

提供代理和 SDK，用来调用多家模型供应商。用一个 Base URL 和一个密钥，把 LiteLLM proxy 接到 ExoticRouter：这里是要填的值，以及它们在 LiteLLM proxy 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL（OpenAI 兼容 API） | `https://api.exoticrouter.com/v1` |
| Base URL（Anthropic API） | `https://api.exoticrouter.com` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 在 LiteLLM proxy 里 {#steps}

1. 把下面的文件保存为 config.yaml。
2. 在运行代理的 shell 里设置密钥：`export EXOTICROUTER_API_KEY=sk-er-YOUR-KEY`
3. 启动代理：`litellm --config config.yaml`

## 配置文件 {#config}

这是一个示例，只列了几个模型，密钥用占位符代替。把 `sk-er-YOUR-KEY` 换成你自己的密钥。

```yaml title="config.yaml"
model_list:
  - model_name: anthropic/claude-fable-5-2
    litellm_params:
      model: openai/anthropic/claude-fable-5-2
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: anthropic/claude-haiku-5-5
    litellm_params:
      model: openai/anthropic/claude-haiku-5-5
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: anthropic/claude-opus-5
    litellm_params:
      model: openai/anthropic/claude-opus-5
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: anthropic/claude-opus-5-5
    litellm_params:
      model: openai/anthropic/claude-opus-5-5
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: anthropic/claude-sonnet-5
    litellm_params:
      model: openai/anthropic/claude-sonnet-5
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: anthropic/claude-sonnet-5-5
    litellm_params:
      model: openai/anthropic/claude-sonnet-5-5
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: openai/gpt-6.1-sol
    litellm_params:
      model: openai/openai/gpt-6.1-sol
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: openai/gpt-6.2-astra
    litellm_params:
      model: openai/openai/gpt-6.2-astra
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: openai/gpt-6.2-sol
    litellm_params:
      model: openai/openai/gpt-6.2-sol
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
  - model_name: 360/gpt-6.1-sol
    litellm_params:
      model: openai/360/gpt-6.1-sol
      api_base: https://api.exoticrouter.com/v1
      api_key: os.environ/EXOTICROUTER_API_KEY
```

## 然后 {#then}

代理列出的 ID 和模型页面上的一样。调用它时用它自己的 master key，不要用你的 ExoticRouter 密钥。

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=litellm)页面会为 LiteLLM proxy 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

| API | 模型 |
| --- | --- |
| OpenAI 兼容 | 模型库里的所有文本模型 |
| Anthropic | Claude 模型 |

这个设置的说明见 [LiteLLM proxy 自己的文档](https://docs.litellm.ai/docs/providers/openai_compatible)。

## 更多自动化 {#more}

- [n8n](/zh/integrations/n8n/)：用智能体和模型节点搭建自动化工作流。
- [Dify](/zh/integrations/dify/)：设计模型应用、检索系统和智能体工作流。
- [Flowise](/zh/integrations/flowise/)：用可视化的方式搭建模型流水线和智能体工作流。
- [Langflow](/zh/integrations/langflow/)：用可视化编辑器组装模型和智能体工作流。
- [Browser Use](/zh/integrations/browser-use/)：让智能体通过浏览器操作网站。
