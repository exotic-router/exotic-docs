---
title: "LangChain"
description: "在 LangChain 里使用 ExoticRouter：要填的 Base URL、API 密钥和模型 ID，以及各自填在哪里。OpenAI 兼容、Anthropic、Gemini API。"
head:
  - tag: title
    content: "LangChain 设置：Base URL 与 API 密钥 | ExoticRouter 文档"
---

提供模型集成和抽象，用来构建智能体。用一个 Base URL 和一个密钥，把 LangChain 接到 ExoticRouter：这里是要填的值，以及它们在 LangChain 里填在哪里。

## 要填什么 {#values}

| 设置 | 值 |
| --- | --- |
| Base URL（OpenAI 兼容 API） | `https://api.exoticrouter.com/v1` |
| Base URL（Anthropic API） | `https://api.exoticrouter.com` |
| Base URL（Gemini API） | `https://api.exoticrouter.com` |
| API 密钥 | 你的密钥，在 [API 密钥](https://exoticrouter.com/zh/dashboard/keys/)页面 |
| 模型 | 模型 ID，例如 `anthropic/claude-sonnet-5-5`，见[模型页面](https://exoticrouter.com/zh/models/) |

如果工具会自己在地址后面加 `/v1`，就填 `https://api.exoticrouter.com`。

## 第一个请求 {#config}

这是一个示例，只列了几个模型，密钥用占位符代替。把 `sk-er-YOUR-KEY` 换成你自己的密钥。

```python title="example.py"
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="anthropic/claude-opus-5-5", base_url="https://api.exoticrouter.com/v1", api_key="sk-er-YOUR-KEY")

reply = llm.invoke("Hello")
print(reply.content)
```

## 然后 {#then}

先安装 langchain-openai。模型库里的每个模型都能通过这个接口调用。

:::note
已经登录？控制台里的[接入](https://exoticrouter.com/zh/dashboard/setup/?tool=langchain)页面会为 LangChain 生成这份配置，自动填好你的密钥和当前可用的模型。
:::

## 它能用哪些模型 {#models}

| API | 模型 |
| --- | --- |
| OpenAI 兼容 | 模型库里的所有文本模型 |
| Anthropic | Claude 模型 |
| Gemini | Gemini 模型 |

这个设置的说明见 [LangChain 自己的文档](https://python.langchain.com/docs/integrations/chat/openai/)。

## 更多框架与 SDK {#more}

- [Vercel AI SDK](/zh/integrations/vercel-ai-sdk/)：连接模型供应商、工具、结构化输出和流式界面。
- [OpenAI Agents SDK](/zh/integrations/openai-agents-sdk/)：构建带工具、交接、护栏和追踪的智能体。
- [LangGraph](/zh/integrations/langgraph/)：把有状态的智能体工作流编排成图。
- [LlamaIndex](/zh/integrations/llamaindex/)：基于外部数据构建智能体和检索应用。
- [Claude Agent SDK](/zh/integrations/claude-agent-sdk/)：围绕 Claude 会用工具的智能体循环构建应用。
- [Google Agent Development Kit](/zh/integrations/google-agent-development-kit/)：用 Google 的开发工具包构建、评测和部署智能体。
