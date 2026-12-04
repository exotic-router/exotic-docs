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

- [Claude Code](/zh/integrations/claude-code/)：Anthropic
- [Codex](/zh/integrations/openai-codex/)：OpenAI
- [OpenCode](/zh/integrations/opencode/)：OpenAI · Anthropic
- [Kilo Code](/zh/integrations/kilo/)：OpenAI · Anthropic
- [Qwen Code](/zh/integrations/qwen-code/)：OpenAI · Anthropic · Gemini
- [Gemini CLI](/zh/integrations/gemini-cli/)：Gemini
- [Goose](/zh/integrations/goose/)：OpenAI · Anthropic
- [Aider](/zh/integrations/aider/)：OpenAI
- [Pi](/zh/integrations/pi-coding-agent/)：OpenAI · Anthropic · Gemini
- [Oh My Pi](/zh/integrations/oh-my-pi/)：OpenAI
- [Droid](/zh/integrations/factory-droid/)：OpenAI · Anthropic
- [Crush](/zh/integrations/crush/)：OpenAI
- [GitHub Copilot CLI](/zh/integrations/github-copilot/)：OpenAI · Anthropic
- [Command Code](/zh/integrations/command-code/)：OpenAI
- [OpenClaw](/zh/integrations/openclaw/)：OpenAI · Anthropic · Gemini
- [Hermes Agent](/zh/integrations/hermes-agent/)：OpenAI · Anthropic
- [Mistral Vibe](/zh/integrations/mistral-vibe/)：OpenAI · Anthropic
- [Kimi Code](/zh/integrations/kimi-code/)：OpenAI · Anthropic · Gemini
- [Open Interpreter](/zh/integrations/open-interpreter/)：OpenAI · Anthropic
- [Amp](/zh/integrations/amp/)：OpenAI
- [OpenHands](/zh/integrations/openhands/)：OpenAI
- [SWE-agent](/zh/integrations/swe-agent/)：OpenAI
- [mini-SWE-agent](/zh/integrations/mini-swe-agent/)：OpenAI
- [Deep Agents](/zh/integrations/deep-agents/)：OpenAI · Anthropic
- [fast-agent](/zh/integrations/fast-agent/)：OpenAI · Anthropic
- [Docker Agent](/zh/integrations/docker-agent/)：OpenAI · Anthropic
- [Claude Agent for ACP](/zh/integrations/claude-agent-for-acp/)：Anthropic
- [Pi ACP adapter](/zh/integrations/pi-acp-adapter/)：OpenAI · Anthropic · Gemini
- [VT Code](/zh/integrations/vt-code/)：OpenAI · Anthropic

## 编辑器 {#editors}

- [Cline](/zh/integrations/cline/)：OpenAI · Anthropic
- [Continue](/zh/integrations/continue/)：OpenAI
- [Zed](/zh/integrations/zed/)：OpenAI · Anthropic
- [VS Code](/zh/integrations/vs-code/)：OpenAI
- [JetBrains AI Assistant](/zh/integrations/jetbrains-ai-assistant/)：OpenAI
- [TRAE](/zh/integrations/trae/)：OpenAI · Anthropic

## 聊天应用 {#chat}

- [Open WebUI](/zh/integrations/open-webui/)：OpenAI
- [SillyTavern](/zh/integrations/sillytavern/)：OpenAI
- [LibreChat](/zh/integrations/librechat/)：OpenAI
- [LobeHub](/zh/integrations/lobehub/)：OpenAI · Anthropic · Gemini
- [Cherry Studio](/zh/integrations/cherry-studio/)：OpenAI · Anthropic · Gemini
- [AnythingLLM](/zh/integrations/anythingllm/)：OpenAI
- [Jan](/zh/integrations/jan/)：OpenAI
- [Chatbox](/zh/integrations/chatbox/)：OpenAI

## 框架与 SDK {#frameworks}

- [Vercel AI SDK](/zh/integrations/vercel-ai-sdk/)：OpenAI · Anthropic · Gemini
- [LangChain](/zh/integrations/langchain/)：OpenAI · Anthropic · Gemini
- [OpenAI Agents SDK](/zh/integrations/openai-agents-sdk/)：OpenAI
- [LangGraph](/zh/integrations/langgraph/)：OpenAI · Anthropic · Gemini
- [LlamaIndex](/zh/integrations/llamaindex/)：OpenAI · Anthropic
- [Claude Agent SDK](/zh/integrations/claude-agent-sdk/)：Anthropic
- [Google Agent Development Kit](/zh/integrations/google-agent-development-kit/)：OpenAI
- [Pydantic AI](/zh/integrations/pydantic-ai/)：OpenAI · Anthropic
- [CrewAI](/zh/integrations/crewai/)：OpenAI · Anthropic
- [Mastra](/zh/integrations/mastra/)：OpenAI · Anthropic
- [Microsoft Agent Framework](/zh/integrations/microsoft-agent-framework/)：OpenAI
- [AutoGen](/zh/integrations/autogen/)：OpenAI · Anthropic
- [Semantic Kernel](/zh/integrations/semantic-kernel/)：OpenAI
- [Agno](/zh/integrations/agno/)：OpenAI
- [Letta](/zh/integrations/letta/)：OpenAI
- [Strands Agents](/zh/integrations/strands-agents/)：OpenAI · Anthropic
- [Haystack](/zh/integrations/haystack/)：OpenAI
- [DSPy](/zh/integrations/dspy/)：OpenAI
- [smolagents](/zh/integrations/smolagents/)：OpenAI
- [CopilotKit](/zh/integrations/copilotkit/)：OpenAI
- [MetaGPT](/zh/integrations/metagpt/)：OpenAI · Anthropic
- [LiveKit Agents](/zh/integrations/livekit-agents/)：OpenAI

## 自动化 {#automation}

- [n8n](/zh/integrations/n8n/)：OpenAI · Anthropic · Gemini
- [Dify](/zh/integrations/dify/)：OpenAI · Anthropic · Gemini
- [LiteLLM proxy](/zh/integrations/litellm/)：OpenAI · Anthropic
- [Flowise](/zh/integrations/flowise/)：OpenAI
- [Langflow](/zh/integrations/langflow/)：OpenAI · Anthropic
- [Browser Use](/zh/integrations/browser-use/)：OpenAI

## 评测与追踪 {#evals}

- [Langfuse](/zh/integrations/langfuse/)：OpenAI
- [LangSmith](/zh/integrations/langsmith/)：OpenAI
- [Promptfoo](/zh/integrations/promptfoo/)：OpenAI · Anthropic · Gemini
- [Braintrust](/zh/integrations/braintrust/)：OpenAI
- [Arize Phoenix](/zh/integrations/arize-phoenix/)：OpenAI · Anthropic
- [Weave](/zh/integrations/weave/)：OpenAI
- [MLflow](/zh/integrations/mlflow/)：OpenAI
- [Inspect AI](/zh/integrations/inspect-ai/)：OpenAI · Anthropic · Gemini
- [DeepEval](/zh/integrations/deepeval/)：OpenAI
- [Ragas](/zh/integrations/ragas/)：OpenAI
- [EleutherAI LM Evaluation Harness](/zh/integrations/eleutherai-lm-evaluation-harness/)：OpenAI
- [Harbor](/zh/integrations/harbor/)：OpenAI · Anthropic · Gemini

没找到你的工具？只要它有填 Base URL 和密钥的地方，把上面表格里的值填进去就行。
