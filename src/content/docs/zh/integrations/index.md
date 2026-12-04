---
title: "全部集成"
description: "在 83 个编程智能体、编辑器、框架和聊天应用里使用 ExoticRouter，从 Claude Code、Codex 到 LangChain、n8n：Base URL、密钥，以及填在哪里。"
head:
  - tag: title
    content: "集成：编程智能体、编辑器与框架 | ExoticRouter 文档"
---

只要工具能填 Base URL 和密钥，就能用 ExoticRouter。这 83 个工具的官方文档里都有这样的设置；每个页面都写明要填的值和填在哪里。

这里的每个工具要填的都是同样三样东西：把网关地址作为 Base URL、你的密钥，以及一个模型 ID。填哪个地址，取决于工具使用哪种 API。

| 工具使用的 API | Base URL | 模型 |
| --- | --- | --- |
| OpenAI 兼容 | `https://api.exoticrouter.com/v1` | 模型库里的所有文本模型 |
| Anthropic | `https://api.exoticrouter.com` | Claude 模型 |
| Gemini | `https://api.exoticrouter.com` | Gemini 模型 |

## 编程智能体 {#agents}

- [Claude Code](/docs/zh/integrations/claude-code/)：Anthropic
- [Codex](/docs/zh/integrations/openai-codex/)：OpenAI
- [OpenCode](/docs/zh/integrations/opencode/)：OpenAI · Anthropic
- [Kilo Code](/docs/zh/integrations/kilo/)：OpenAI · Anthropic
- [Qwen Code](/docs/zh/integrations/qwen-code/)：OpenAI · Anthropic · Gemini
- [Gemini CLI](/docs/zh/integrations/gemini-cli/)：Gemini
- [Goose](/docs/zh/integrations/goose/)：OpenAI · Anthropic
- [Aider](/docs/zh/integrations/aider/)：OpenAI
- [Pi](/docs/zh/integrations/pi-coding-agent/)：OpenAI · Anthropic · Gemini
- [Oh My Pi](/docs/zh/integrations/oh-my-pi/)：OpenAI
- [Droid](/docs/zh/integrations/factory-droid/)：OpenAI · Anthropic
- [Crush](/docs/zh/integrations/crush/)：OpenAI
- [GitHub Copilot CLI](/docs/zh/integrations/github-copilot/)：OpenAI · Anthropic
- [Command Code](/docs/zh/integrations/command-code/)：OpenAI
- [OpenClaw](/docs/zh/integrations/openclaw/)：OpenAI · Anthropic · Gemini
- [Hermes Agent](/docs/zh/integrations/hermes-agent/)：OpenAI · Anthropic
- [Mistral Vibe](/docs/zh/integrations/mistral-vibe/)：OpenAI · Anthropic
- [Kimi Code](/docs/zh/integrations/kimi-code/)：OpenAI · Anthropic · Gemini
- [Open Interpreter](/docs/zh/integrations/open-interpreter/)：OpenAI · Anthropic
- [Amp](/docs/zh/integrations/amp/)：OpenAI
- [OpenHands](/docs/zh/integrations/openhands/)：OpenAI
- [SWE-agent](/docs/zh/integrations/swe-agent/)：OpenAI
- [mini-SWE-agent](/docs/zh/integrations/mini-swe-agent/)：OpenAI
- [Deep Agents](/docs/zh/integrations/deep-agents/)：OpenAI · Anthropic
- [fast-agent](/docs/zh/integrations/fast-agent/)：OpenAI · Anthropic
- [Docker Agent](/docs/zh/integrations/docker-agent/)：OpenAI · Anthropic
- [Claude Agent for ACP](/docs/zh/integrations/claude-agent-for-acp/)：Anthropic
- [Pi ACP adapter](/docs/zh/integrations/pi-acp-adapter/)：OpenAI · Anthropic · Gemini
- [VT Code](/docs/zh/integrations/vt-code/)：OpenAI · Anthropic

## 编辑器 {#editors}

- [Cline](/docs/zh/integrations/cline/)：OpenAI · Anthropic
- [Continue](/docs/zh/integrations/continue/)：OpenAI
- [Zed](/docs/zh/integrations/zed/)：OpenAI · Anthropic
- [VS Code](/docs/zh/integrations/vs-code/)：OpenAI
- [JetBrains AI Assistant](/docs/zh/integrations/jetbrains-ai-assistant/)：OpenAI
- [TRAE](/docs/zh/integrations/trae/)：OpenAI · Anthropic

## 聊天应用 {#chat}

- [Open WebUI](/docs/zh/integrations/open-webui/)：OpenAI
- [SillyTavern](/docs/zh/integrations/sillytavern/)：OpenAI
- [LibreChat](/docs/zh/integrations/librechat/)：OpenAI
- [LobeHub](/docs/zh/integrations/lobehub/)：OpenAI · Anthropic · Gemini
- [Cherry Studio](/docs/zh/integrations/cherry-studio/)：OpenAI · Anthropic · Gemini
- [AnythingLLM](/docs/zh/integrations/anythingllm/)：OpenAI
- [Jan](/docs/zh/integrations/jan/)：OpenAI
- [Chatbox](/docs/zh/integrations/chatbox/)：OpenAI

## 框架与 SDK {#frameworks}

- [Vercel AI SDK](/docs/zh/integrations/vercel-ai-sdk/)：OpenAI · Anthropic · Gemini
- [LangChain](/docs/zh/integrations/langchain/)：OpenAI · Anthropic · Gemini
- [OpenAI Agents SDK](/docs/zh/integrations/openai-agents-sdk/)：OpenAI
- [LangGraph](/docs/zh/integrations/langgraph/)：OpenAI · Anthropic · Gemini
- [LlamaIndex](/docs/zh/integrations/llamaindex/)：OpenAI · Anthropic
- [Claude Agent SDK](/docs/zh/integrations/claude-agent-sdk/)：Anthropic
- [Google Agent Development Kit](/docs/zh/integrations/google-agent-development-kit/)：OpenAI
- [Pydantic AI](/docs/zh/integrations/pydantic-ai/)：OpenAI · Anthropic
- [CrewAI](/docs/zh/integrations/crewai/)：OpenAI · Anthropic
- [Mastra](/docs/zh/integrations/mastra/)：OpenAI · Anthropic
- [Microsoft Agent Framework](/docs/zh/integrations/microsoft-agent-framework/)：OpenAI
- [AutoGen](/docs/zh/integrations/autogen/)：OpenAI · Anthropic
- [Semantic Kernel](/docs/zh/integrations/semantic-kernel/)：OpenAI
- [Agno](/docs/zh/integrations/agno/)：OpenAI
- [Letta](/docs/zh/integrations/letta/)：OpenAI
- [Strands Agents](/docs/zh/integrations/strands-agents/)：OpenAI · Anthropic
- [Haystack](/docs/zh/integrations/haystack/)：OpenAI
- [DSPy](/docs/zh/integrations/dspy/)：OpenAI
- [smolagents](/docs/zh/integrations/smolagents/)：OpenAI
- [CopilotKit](/docs/zh/integrations/copilotkit/)：OpenAI
- [MetaGPT](/docs/zh/integrations/metagpt/)：OpenAI · Anthropic
- [LiveKit Agents](/docs/zh/integrations/livekit-agents/)：OpenAI

## 自动化 {#automation}

- [n8n](/docs/zh/integrations/n8n/)：OpenAI · Anthropic · Gemini
- [Dify](/docs/zh/integrations/dify/)：OpenAI · Anthropic · Gemini
- [LiteLLM proxy](/docs/zh/integrations/litellm/)：OpenAI · Anthropic
- [Flowise](/docs/zh/integrations/flowise/)：OpenAI
- [Langflow](/docs/zh/integrations/langflow/)：OpenAI · Anthropic
- [Browser Use](/docs/zh/integrations/browser-use/)：OpenAI

## 评测与追踪 {#evals}

- [Langfuse](/docs/zh/integrations/langfuse/)：OpenAI
- [LangSmith](/docs/zh/integrations/langsmith/)：OpenAI
- [Promptfoo](/docs/zh/integrations/promptfoo/)：OpenAI · Anthropic · Gemini
- [Braintrust](/docs/zh/integrations/braintrust/)：OpenAI
- [Arize Phoenix](/docs/zh/integrations/arize-phoenix/)：OpenAI · Anthropic
- [Weave](/docs/zh/integrations/weave/)：OpenAI
- [MLflow](/docs/zh/integrations/mlflow/)：OpenAI
- [Inspect AI](/docs/zh/integrations/inspect-ai/)：OpenAI · Anthropic · Gemini
- [DeepEval](/docs/zh/integrations/deepeval/)：OpenAI
- [Ragas](/docs/zh/integrations/ragas/)：OpenAI
- [EleutherAI LM Evaluation Harness](/docs/zh/integrations/eleutherai-lm-evaluation-harness/)：OpenAI
- [Harbor](/docs/zh/integrations/harbor/)：OpenAI · Anthropic · Gemini

没找到你的工具？只要它有填 Base URL 和密钥的地方，把上面表格里的值填进去就行。
