# Awesome local LLM

> A curated list of awesome platforms, tools, practices and resources that helps run LLMs locally

[Home](../README.md) | [Live site ↗](https://patrickclery.com/awesomer/l/local-llm/) | [Source ↗](https://github.com/rafska/awesome-local-llm)

## Top 10 Trending

| # | Repo | Stars | 7d | 30d | 90d |
|---|------|-------|----|-----|-----|
| 1 | [orca](../r/stablyai~orca.md) | 227,455 | +17,846 | +77,709 | +143,941 |
| 2 | [t3code](../r/pingdotgg~t3code.md) | 118,929 | +8,622 | +32,747 | +94,759 |
| 3 | [Strata](../r/niko1221~strata.md) | 72,248 | +3,647 | +22,525 | +65,477 |
| 4 | [superpowers](../r/obra~superpowers.md) | 346,405 | +3,298 | +16,068 | +52,237 |
| 5 | [firecrawl](../r/firecrawl~firecrawl.md) | 226,876 | +3,281 | +12,454 | +39,133 |
| 6 | [hermes-agent](../r/nousresearch~hermes-agent.md) | 278,467 | +2,609 | +11,369 | +30,368 |
| 7 | [opencode](../r/sst~opencode.md) | 238,171 | +2,352 | +8,098 | +26,761 |
| 8 | [paperclip](../r/paperclipai~paperclip.md) | 125,840 | +1,776 | +7,234 | +29,800 |
| 9 | [pi](../r/earendil-works~pi.md) | 130,829 | +1,667 | +5,866 | +19,281 |
| 10 | [magnitude](../r/magnitudedev~magnitude.md) | 26,334 | +1,495 | +16,975 | +20,107 |

## Table of Contents

- [Agent Frameworks](#agent-frameworks)
- [Agents](#agents)
- [Browser Automation](#browser-automation)
- [Coding Agents](#coding-agents)
- [Computer Use](#computer-use)
- [Context Engineering](#context-engineering)
- [Explorers, Benchmarks, Leaderboards](#explorers-benchmarks-leaderboards)
- [Hardware](#hardware)
- [Inference](#inference)
- [Inference engines](#inference-engines)
- [Inference platforms](#inference-platforms)
- [Memory Management](#memory-management)
- [Miscellaneous](#miscellaneous)
- [Model Context Protocol](#model-context-protocol)
- [Models](#models)
- [Prompt Engineering](#prompt-engineering)
- [Research](#research)
- [Retrieval-Augmented Generation](#retrieval-augmented-generation)
- [Security and Sandboxing](#security-and-sandboxing)
- [Testing, Evaluation and Observability](#testing-evaluation-and-observability)
- [Training and Fine-tuning](#training-and-fine-tuning)
- [User Interfaces](#user-interfaces)

## Agent Frameworks

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [t3code](../r/pingdotgg~t3code.md) | The best way to control Claude Code, Codex and more from any computer or phone | 118,929 | +8,622 |
| [hermes-agent](../r/nousresearch~hermes-agent.md) | The agent that grows with you | 278,467 | +2,609 |
| [paperclip](../r/paperclipai~paperclip.md) | The open-source app everyone uses to manage agents at work | 125,840 | +1,776 |
| [pi](../r/earendil-works~pi.md) | AI agent toolkit: unified LLM API, agent loop, TUI, coding agent CLI | 130,829 | +1,667 |
| [anything-llm](../r/mintplex-labs~anything-llm.md) | Stop renting your intelligence. Own it with AnythingLLM. Everything you need for a powerful local-first agent experience | 69,828 | +262 |
| [langchain](../r/langchain-ai~langchain.md) | The agent engineering platform. | 151,389 | +250 |
| [crewAI](../r/crewaiinc~crewai.md) | Framework for orchestrating role-playing, autonomous AI agents. By fostering collaborative intelligence, CrewAI empowers | 62,433 | +224 |
| [openai-agents-python](../r/openai~openai-agents-python.md) | A lightweight, powerful framework for multi-agent workflows | 31,709 | +186 |
| [langflow](../r/langflow-ai~langflow.md) | Langflow is a powerful tool for building and deploying AI-powered agents and workflows. | 157,610 | +146 |
| [AutoGPT](../r/significant-gravitas~autogpt.md) | AutoGPT gives you a team of AI experts for research, content, sales, and operations. Use the managed platform or self-ho | 188,847 | +142 |
| [LobeHub](../r/lobehub~lobehub.md) | 🤯 LobeHub - Super-Agents on Your Team. Add super-agents to the chats your team already uses.They take on work by themse | 87,032 | +141 |
| [pydantic-ai](../r/pydantic~pydantic-ai.md) | How Python does AI. Agents, realtime voice, image generation, embeddings. Every model, every interface, typed end to end | 22,033 | +129 |
| [Paradev](../r/paradevai~paradev.md) | Paradev is an open-source Codex App and Conductor alternative. Orchestrate an army coding agents in parallel with your o | 17,784 | +105 |
| [agent-framework](../r/microsoft~agent-framework.md) | A framework for building, orchestrating and deploying AI agents and multi-agent workflows with support for Python and .N | 566 | +83 |
| [NemoClaw](../r/nvidia~nemoclaw.md) | Run agents like Hermes, LangChain Deep Agents, and OpenClaw more securely inside NVIDIA OpenShell with managed inference | 23,359 | +64 |
| [txtai](../r/neuml~txtai.md) | 💡 All-in-one AI framework for semantic search, LLM orchestration and language model workflows | 13,925 | +54 |
| [agno](../r/agno-agi~agno.md) | The proactive agent platform | 43,663 | +50 |
| [llama_index](../r/run-llama~llama_index.md) | LlamaIndex is the document processing platform for AI | 53,424 | +47 |
| [sim](../r/simstudioai~sim.md) | Translate company workflows into background agents. 280+ integrations, durable execution, and observability. | 30,402 | +37 |
| [emdash](../r/generalaction~emdash.md) | Emdash Classic is the open-source desktop app for running coding agents in parallel. Use your favorite agents in isolate | 6,425 | +22 |
| [genkit](../r/genkit-ai~genkit.md) | Open-source framework for building agentic apps in JavaScript, Go, Dart, and Python, built and used in production by Goo | 6,766 | +21 |
| [Flowise](../r/flowiseai~flowise.md) | Build AI Agents, Visually | 55,637 | +15 |
| [camel](../r/camel-ai~camel.md) | 🐫 CAMEL: The first and the best multi-agent framework. Finding the Scaling Law of Agents. https://www.camel-ai.org | 18,175 | +13 |
| [SuperAGI](https://github.com/TransformerOptimus/SuperAGI) | <⚡️> SuperAGI - A dev-first open source autonomous AI agent framework. Enabling developers to build, manage & run useful | 17,765 | +6 |
| [plano](../r/katanemo~plano.md) | Plano is an AI-native proxy server and data plane for agentic apps. Smart LLM routing, observability, agent orchestratio | 7,164 | +4 |
| [mindshub](../r/mindsdb~mindshub.md) | The unified workspace where open-source models get things done for you. | 39,922 | +3 |
| [ragbits](../r/deepsense-ai~ragbits.md) | Building blocks for rapid development of GenAI applications  | 1,681 | +1 |
| [NeMo-Agent-Toolkit](../r/nvidia~nemo-agent-toolkit.md) | The NVIDIA NeMo Agent toolkit is an open-source library for efficiently connecting and optimizing teams of AI agents. | 2,725 | +0 |
| [ClaraVerse](../r/badboysm890~claraverse.md) | Claraverse is a opesource privacy focused ecosystem to replace ChatGPT, Claude, N8N, ImageGen with your own hosted llm,  | 3,903 | -3 |
| [autogen](../r/microsoft~autogen.md) | A programming framework for agentic AI | 62,031 | -7 |

[Back to top](#awesome-local-llm)

## Agents

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [superpowers](../r/obra~superpowers.md) | An agentic skills framework & software development methodology that works. | 346,405 | +3,298 |
| [Agent Skills](../r/agentskills~agentskills.md) | Specification and documentation for Agent Skills | 28,589 | +202 |
| [500+ AI Agent Projects](../r/ashishpatel26~500-ai-agents-projects.md) | The 500 AI Agents Projects is a curated collection of AI agent use cases across various industries. It showcases practic | 41,578 | +115 |
| [agents.md](../r/agentsmd~agents.md.md) | AGENTS.md — a simple, open format for guiding coding agents | 26,307 | +112 |
| [GenAI Agents](../r/nirdiamant~genai_agents.md) | 50+ tutorials and implementations for Generative AI Agent techniques, from basic conversational bots to complex multi-ag | 25,456 | +75 |
| [12-Factor Agents](https://github.com/humanlayer/12-factor-agents) | What are the principles we can use to build LLM-powered software that is actually good enough to put in the hands of pro | 27,861 | +68 |
| [skill-distill](../r/sybil-solutions~skill-distill.md) | Distill a good Claude Code / Codex session into a skill an open-weight model can follow to reproduce the task | 1,712 | +58 |
| [skills](../r/huggingface~skills.md) | Give your agents the power of the Hugging Face ecosystem | 11,599 | +42 |
| [Agents towards production](../r/nirdiamant~agents-towards-production.md) | End-to-end, code-first tutorials for building production-grade GenAI agents. From prototype to enterprise deployment. | 22,210 | +40 |
| [LLM Agents & Ecosystem Handbook](../r/oxbshw~llm-agents-ecosystem-handbook.md) | One-stop handbook for building, deploying, and understanding LLM agents with 60+ skeletons, tutorials, ecosystem guides, | 568 | +2 |

[Back to top](#awesome-local-llm)

## Browser Automation

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [firecrawl](../r/firecrawl~firecrawl.md) | Firecrawl is the knowledge infrastructure to make your agents smarter. It connects your agents to the web, and to Alexan | 226,876 | +3,281 |
| [playwright](../r/microsoft~playwright.md) | Playwright is a framework for Web Testing and Automation. It allows testing Chromium, Firefox and WebKit with a single A | 104,005 | +687 |
| [browser-use](../r/browser-use~browser-use.md) | Stealth browser infrastructure for AI agents. | 124,749 | +495 |
| [BrowserSkill](../r/tencent~browserskill.md) | Let AI agents use your real, logged-in browser without interrupting your work. CLI + extension for browser automation ac | 11,295 | +79 |
| [nanobrowser](../r/nanobrowser~nanobrowser.md) | Open-source AI agent for web automation. Use your real, logged-in browser to automate daily tasks. | 14,708 | +56 |
| [stagehand](../r/browserbase~stagehand.md) | The SDK to extract data and interact with any site on the web. Get started with Claude Code, Codex, Eve, Mastra, and mor | 26,455 | +43 |
| [puppeteer](../r/puppeteer~puppeteer.md) | JavaScript API for Chrome and Firefox | 96,019 | +30 |

[Back to top](#awesome-local-llm)

## Coding Agents

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [orca](../r/stablyai~orca.md) | Orca lets you run a fleet of bots with your own subscription (e.g. Claude Code, Grok, Agy, Codex). Available on desktop, | 227,455 | +17,846 |
| [opencode](../r/sst~opencode.md) | The open source coding agent. | 238,171 | +2,352 |
| [herdr](../r/herdrdev~herdr.md) | the runtime your coding agents live on | 57,021 | +711 |
| [OpenHands](../r/all-hands-ai~openhands.md) | 🙌 OpenHands: AI-Driven Development | 96,755 | +496 |
| [zed](../r/zed-industries~zed.md) | Code at the speed of thought – Zed is a high-performance, multiplayer code editor from the creators of Atom and Tree-sit | 97,947 | +411 |
| [goose](../r/block~goose.md) | an open source, extensible AI agent that goes beyond code suggestions - install, execute, edit, and test with any LLM | 58,416 | +254 |
| [mini-swe-agent](../r/swe-agent~mini-swe-agent.md) | The 100 line AI agent that solves GitHub issues or helps you in your command line. Radically simple, no huge configs, no | 11,043 | +184 |
| [openchamber](../r/openchamber~openchamber.md) | Open-source workspace for AI coding agents. Work with one agent or coordinate dozens. Choose your models, run on your ow | 14,182 | +181 |
| [qwen-code](../r/qwenlm~qwen-code.md) | Open-source AI coding agent for terminal, IDE, desktop, browser & chat — MCP, subagents, skills, multi-model (OpenAI/Ant | 31,730 | +177 |
| [cline](../r/cline~cline.md) | Autonomous coding agent as an SDK, IDE extension, or CLI assistant. | 72,464 | +134 |
| [crush](../r/charmbracelet~crush.md) | Glamourous agentic coding for all 💘 | 29,910 | +74 |
| [aider](../r/aider-ai~aider.md) | aider is AI pair programming in your terminal | 50,658 | +70 |
| [99](../r/theprimeagen~99.md) | Neovim AI agent done right | 4,863 | +55 |
| [kilocode](../r/kilo-org~kilocode.md) | Kilo is the all-in-one agentic engineering platform. Build, ship, and iterate faster with the most popular open source c | 28,450 | +51 |
| [kimi-code](../r/moonshotai~kimi-code.md) | Kimi Code CLI  —  The Starting Point for Next-Gen Agents | 8,531 | +47 |
| [openinterpreter](../r/openinterpreter~openinterpreter.md) | Free, open-source AI agent for your desktop and terminal. An alternative to Claude Cowork and ChatGPT Work that runs ope | 69,169 | +45 |
| [continue](../r/continuedev~continue.md) | open-source coding agent | 36,762 | +32 |
| [humanlayer](../r/humanlayer~humanlayer.md) | multiplayer coding agent workspace | 13,092 | +13 |
| [ProxyAI](../r/carlrobertoh~proxyai.md) | The leading open-source AI copilot for JetBrains. Connect to any model in any environment, and customize your coding exp | 1,940 | +1 |
| [Roo-Code](../r/roocodeinc~roo-code.md) | Roo Code gives you a whole dev team of AI agents in your code editor. | 24,213 | -2 |
| [void](../r/voideditor~void.md) | an open-source Cursor alternative, use AI agents on your codebase, checkpoint and visualize changes, and bring any model | 28,674 | -2 |
| [tabby](../r/tabbyml~tabby.md) | Self-hosted AI coding assistant | 33,904 | -16 |

[Back to top](#awesome-local-llm)

## Computer Use

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [cua](../r/trycua~cua.md) | Scale computer-use 2.0 with open-source drivers, cross-OS sandboxes, and benchmarks for training, evaluation, and data g | 37,497 | +524 |
| [Agent-S](../r/simular-ai~agent-s.md) | Agent S: the state-of-the-art open source computer use agents | 13,388 | +70 |
| [openwork](../r/different-ai~openwork.md) | The open-source alternative to Anthropic Work Suite (Claude Cowork, Duet, Claude Tag) | 24,941 | +70 |
| [OmniParser](../r/microsoft~omniparser.md) | A simple screen parsing tool towards pure vision based GUI agent | 25,721 | +13 |
| [self-operating-computer](../r/othersideai~self-operating-computer.md) | An open-source computer-use AI agent framework. Multimodal language models autonomously control a desktop through screen | 10,344 | +13 |
| [OpenRoom](../r/minimax-ai~openroom.md) | A browser-based desktop where AI Agent operates every app through natural language. | 1,274 | +1 |

[Back to top](#awesome-local-llm)

## Context Engineering

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Context-Engineering](../r/davidkimai~context-engineering.md) | "Context engineering is the delicate art and science of filling the context window with just the right information for t | 9,348 | +7 |
| [Awesome-Context-Engineering](../r/meirtz~awesome-context-engineering.md) |  🔥 Comprehensive survey on Context Engineering: from prompt engineering to production-grade AI systems. hundreds of pap | 3,361 | +4 |

[Back to top](#awesome-local-llm)

## Explorers, Benchmarks, Leaderboards

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [BullshitBench](../r/petergpt~bullshit-benchmark.md) | BullshitBench measures whether AI models challenge nonsensical prompts instead of confidently answering them, created by | 1,939 | +4 |
| [vakra](https://github.com/IBM/vakra) | A Benchmark for Evaluating Multi-Hop, Multi-Source Tool-Calling in AI Agents | 82 | +3 |
| [swe-serve](https://github.com/NVIDIA/swe-serve) | SWE-Serve: an agentic benchmark of 53 production inference-engineering tasks derived from merged SGLang pull requests, r | 27 | +1 |

[Back to top](#awesome-local-llm)

## Hardware

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [ZLUDA](../r/vosen~zluda.md) | CUDA on non-NVIDIA GPUs | 15,315 | +12 |
| [ai-notes](https://github.com/paudley/ai-notes) | Random AI notes for working with local models or playing around with random machine learning bits. | 64 | +0 |

[Back to top](#awesome-local-llm)

## Inference

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [inference-optimisation-skill](../r/sybil-solutions~inference-optimisation-skill.md) | Agent skill for hill-climbing local LLM serving speed (decode, speculative decoding, prefill, KV, startup, TTFT) on any  | 3,913 | +61 |
| [vLLM Production Stack](../r/vllm-project~production-stack.md) | vLLM’s reference system for K8S-native cluster-wide deployment with community-driven performance optimization | 2,788 | +12 |

[Back to top](#awesome-local-llm)

## Inference engines

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Strata](../r/niko1221~strata.md) | Big AI models on any consumer hardware: one-click install for Windows / Linux / Mac. Strata inference engine supports al | 72,248 | +3,647 |
| [magnitude](../r/magnitudedev~magnitude.md) | Open source inference engine that spreads models across your GPU, RAM, and SSD so they run on everyday Macs and PCs. Wor | 26,334 | +1,495 |
| [llama.cpp](../r/ggml-org~llama.cpp.md) | LLM inference in C/C++ | 141,396 | +917 |
| [ollama](../r/ollama~ollama.md) | Get up and running with Inkling, Kimi, GLM, MiniMax, DeepSeek, gpt-oss, Qwen, Gemma and other models. | 192,024 | +772 |
| [vllm](../r/vllm-project~vllm.md) | A high-throughput and memory-efficient inference and serving engine for LLMs | 99,956 | +449 |
| [omlx](../r/jundot~omlx.md) | LLM inference server with continuous batching & SSD caching for Apple Silicon — managed from the macOS menu bar | 26,620 | +409 |
| [BitNet](../r/microsoft~bitnet.md) | Official inference framework for 1-bit LLMs | 43,218 | +275 |
| [sglang](../r/sgl-project~sglang.md) | SGLang is a high-performance serving framework for large language models and multimodal models. | 40,352 | +184 |
| [Nano-vLLM](../r/geeeekexplorer~nano-vllm.md) | Nano vLLM | 17,051 | +106 |
| [exo](../r/exo-explore~exo.md) | Run frontier AI locally. | 49,023 | +79 |
| [tokenspeed](../r/lightseekorg~tokenspeed.md) | TokenSpeed is a speed-of-light LLM inference engine. | 3,208 | +74 |
| [LiteRT-LM](../r/google-ai-edge~litert-lm.md) | LiteRT-LM is Google's production-ready, high-performance, open-source inference framework for deploying Large Language M | 7,323 | +72 |
| [TensorRT-LLM](../r/nvidia~tensorrt-llm.md) | TensorRT LLM provides users with an easy-to-use Python API to define Large Language Models (LLMs) and supports state-of- | 15,426 | +68 |
| [mlx-lm](../r/ml-explore~mlx-lm.md) | Run LLMs with MLX | 8,131 | +64 |
| [koboldcpp](../r/lostruins~koboldcpp.md) | KoboldCpp - Run GGUF AI models locally with a KoboldAI UI. One File. Zero Install. | 12,670 | +59 |
| [dynamo](../r/ai-dynamo~dynamo.md) | A Datacenter Scale Distributed Inference Serving Framework | 8,807 | +41 |
| [flashinfer](../r/flashinfer-ai~flashinfer.md) | FlashInfer: Kernel Library for LLM Serving | 7,204 | +36 |
| [ik_llama.cpp](../r/ikawrakow~ik_llama.cpp.md) | llama.cpp fork with additional SOTA quants and improved performance | 3,680 | +34 |
| [mini-sglang](../r/sgl-project~mini-sglang.md) | A compact implementation of SGLang, designed to demystify the complexities of modern LLM serving systems. | 5,843 | +31 |
| [gpustack](../r/gpustack~gpustack.md) | A GPU cluster manager for high-performance AI model serving (vLLM, SGLang) and on-demand SSH-accessible GPU instances. | 6,316 | +30 |
| [FastFlowLM](../r/fastflowlm~fastflowlm.md) | Run LLMs on AMD Ryzen™ AI NPUs in minutes; purpose-built and deeply optimized for the AMD NPUs. | 2,254 | +26 |
| [LiteRT](../r/google-ai-edge~litert.md) | LiteRT, successor to TensorFlow Lite. is Google's On-device framework for high-performance ML & GenAI deployment on edge | 3,802 | +24 |
| [executorch](../r/pytorch~executorch.md) | On-device AI across mobile, embedded and edge for PyTorch | 5,278 | +21 |
| [mlx-vlm](../r/blaizzy~mlx-vlm.md) | MLX-VLM is a package for inference and fine-tuning of Vision Language Models (VLMs) on your Mac using MLX. | 6,060 | +18 |
| [mistral.rs](../r/ericlbuehler~mistral.rs.md) | Fast, flexible LLM inference | 7,991 | +17 |
| [distributed-llama](../r/b4rtaz~distributed-llama.md) | Distributed LLM inference. Connect home devices into a powerful cluster to accelerate LLM inference. More devices means  | 3,178 | +11 |
| [llm-scaler](../r/intel~llm-scaler.md) | run LLMs on Intel Arc™ Pro B60 GPUs | 614 | +8 |
| [sonar](../r/dphnai~sonar.md) | Large-scale LLM inference engine | 1,926 | +5 |
| [krasis](../r/brontoguana~krasis.md) | Krasis is a Hybrid LLM runtime which focuses on efficient running of larger models on consumer grade VRAM limited hardwa | 531 | +0 |
| [vllm-gfx906](../r/nlzy~vllm-gfx906.md) | vLLM for AMD gfx906 GPUs, e.g. Radeon VII / MI50 / MI60 | 436 | -1 |

[Back to top](#awesome-local-llm)

## Inference platforms

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [unsloth](../r/unslothai~unsloth.md) | Run and train LLMs and diffusion models locally. Supports GGUF, MLX, Qwen4, DeepSeek-V4.1, Gemma 4, FLUX and more. | 86,137 | +1,047 |
| [jan](../r/menloresearch~jan.md) | Jan is an open source alternative to ChatGPT that runs 100% offline on your computer. | 46,987 | +134 |
| [LocalAI](../r/mudler~localai.md) | LocalAI is the open-source AI engine. Run any model - LLMs, vision, voice, image, video - on any hardware. No GPU requir | 51,247 | +130 |
| [ChatBox](../r/chatboxai~chatbox.md) | Powerful AI Client | 42,914 | +62 |
| [lemonade](../r/lemonade-sdk~lemonade.md) | Lemonade helps users discover and run local AI apps by serving optimized LLMs right from their own GPUs and NPUs. Join o | 6,563 | +51 |

[Back to top](#awesome-local-llm)

## Memory Management

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [mem0](../r/mem0ai~mem0.md) | The Memory Layer for AI Agents - Drop-in memory infrastructure for AI agents and apps. Context that persists. Built for  | 71,211 | +291 |
| [cognee](../r/topoteretes~cognee.md) | Cognee: AI Memory for Agents | 34,345 | +187 |
| [TencentDB-Agent-Memory](../r/tencentcloud~tencentdb-agent-memory.md) | TencentDB Agent Memory is a team-level memory hub for AI Agents — turning conversations, docs, and code into four reusab | 31,762 | +117 |
| [mempalace](../r/milla-jovovich~mempalace.md) | The best-benchmarked open-source AI memory system. And it's free. | 61,217 | +88 |
| [supermemory](../r/supermemoryai~supermemory.md) | Memory and context engine + app that is extremely fast, scalable, and can be run fully locally. The Memory API for the A | 32,392 | +82 |
| [letta](../r/letta-ai~letta.md) | Build stateful agents: AI that can learn and self-improve over time. | 25,877 | +61 |
| [LMCache](../r/lmcache~lmcache.md) | LMCache: Supercharge Your LLM with the Fastest KV Cache Layer | 12,729 | +43 |
| [memU](../r/nevamind-ai~memu.md) | Open-source personal memory for AI agents. One long-term memory shared by Claude Code, Codex, Cursor, OpenClaw and more. | 14,702 | +15 |
| [reasoning-bank](../r/google-research~reasoning-bank.md) | a memory mechanism for agents that learns from both successful and failed trajectories, with reasoning stored as memory  | 670 | +5 |

[Back to top](#awesome-local-llm)

## Miscellaneous

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [context7](../r/upstash~context7.md) | Context7 Platform -- Up-to-date docs for AI agents | 67,197 | +299 |
| [presenton](../r/presenton~presenton.md) | Open-Source AI Presentation Generator and API (Gamma, Canva, Beautiful AI, Decktopus, Presentations AI Alternative) | 12,510 | +87 |
| [deepwiki-open](../r/asyncfuncai~deepwiki-open.md) | Open Source DeepWiki: AI-Powered Wiki Generator for GitHub/Gitlab/Bitbucket Repositories. Join the discord: https://disc | 18,690 | +32 |
| [mobile-use](../r/minitap-ai~mobile-use.md) | AI agents can now use real Android and iOS apps, just like a human. | 3,504 | +15 |
| [speakr](../r/murtaza-nasir~speakr.md) | Speakr is a personal, self-hosted web application designed for transcribing audio recordings | 4,306 | +13 |
| [cai](../r/aliasrobotics~cai.md) | Cybersecurity AI (CAI), the framework for AI Security | 9,919 | +9 |
| [Observer](../r/roy3838~observer.md) | The micro-agent orchestrator that monitors anything for you. Running on local models. Open Source. | 1,834 | +5 |
| [OmniGen2](../r/vectorspacelab~omnigen2.md) | OmniGen2: Exploration to Advanced Multimodal Generation. https://arxiv.org/abs/2506.18871 | 4,123 | +3 |
| [gabber](https://github.com/gabber-dev/gabber) | Build AI applications that can see, hear, and speak using your screens, microphones, and cameras as inputs. | 1,112 | +1 |
| [4o-ghibli-at-home](https://github.com/TheAhmadOsman/4o-ghibli-at-home) | The GPT-4o image generation we have at home. A powerful, self-hosted AI photo stylizer built for performance and privacy | 491 | +0 |
| [local-llm](../r/jamesob~local-llm.md) | Everything I know about running LLMs locally | 1,906 | +0 |
| [promptcat](https://github.com/sevenreasons/promptcat) | A zero-dependency prompt manager/catalog/library in a single HTML file. Everything is stored locally in your browser. Me | 89 | +0 |

[Back to top](#awesome-local-llm)

## Model Context Protocol

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [chrome-devtools-mcp](../r/chromedevtools~chrome-devtools-mcp.md) | Chrome DevTools for coding agents | 65,047 | +597 |
| [playwright-mcp](../r/microsoft~playwright-mcp.md) | Playwright MCP server | 41,710 | +300 |
| [github-mcp-server](../r/github~github-mcp-server.md) | GitHub's official MCP Server | 35,662 | +151 |
| [dbhub](../r/bytebase~dbhub.md) | Token conscious database MCP server for Postgres, MySQL, SQL Server, Oracle, MariaDB, SQLite, ClickHouse, DuckDB, MongoD | 4,230 | +44 |
| [n8n-mcp](../r/czlonkowski~n8n-mcp.md) | MCP server that lets Claude, ChatGPT, Cursor and other AI assistants operate n8n: debug, edit, validate, test and build  | 23,487 | +36 |
| [awslabs/mcp](../r/awslabs~mcp.md) | Open source MCP Servers for AWS | 10,087 | +25 |
| [mcp-atlassian](../r/sooperset~mcp-atlassian.md) | MCP server for Atlassian tools (Confluence, Jira) | 6,261 | +16 |

[Back to top](#awesome-local-llm)

## Models

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [llmfit](../r/alexsjones~llmfit.md) | Hundreds of models & providers. One command to find what runs on your hardware. | 42,222 | +320 |
| [nanochat](../r/karpathy~nanochat.md) | The best ChatGPT that $100 can buy. | 61,701 | +193 |
| [llama-swap](../r/mostlygeek~llama-swap.md) | Reliable model swapping for any local AI server. Chosen by thousands of users.  Batteries included. If we don't have it, | 6,658 | +68 |
| [outlines](../r/dottxt-ai~outlines.md) | Structured Outputs | 16,077 | +10 |
| [llguidance](../r/guidance-ai~llguidance.md) | Super-fast Structured Outputs | 940 | +2 |
| [gguf-docs](https://github.com/iuliaturc/gguf-docs) | Docs for GGUF quantization (unofficial) | 536 | +1 |

[Back to top](#awesome-local-llm)

## Prompt Engineering

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [system_prompts_leaks](../r/asgeirtj~system_prompts_leaks.md) | Leaked system prompts of ChatGPT, Claude, Gemini and more. The hidden system prompt of every popular chatbot, in full, e | 75,724 | +550 |
| [Prompt Engineering Guide](../r/dair-ai~prompt-engineering-guide.md) | 🐙 Guides, papers, lessons, notebooks and resources for prompt engineering, context engineering, RAG, and AI Agents. | 81,118 | +126 |
| [system-prompts-and-models-of-ai-tools](../r/x1xhlol~system-prompts-and-models-of-ai-tools.md) | FULL Augment Code, Claude Code, Cluely, CodeBuddy, Comet, Cursor, Devin AI, Junie, Kiro, Leap.new, Lovable, Manus, Notio | 145,322 | +49 |
| [Prompt Engineering by NirDiamant](../r/nirdiamant~prompt_engineering.md) | 22 prompt engineering techniques with hands-on Jupyter Notebook tutorials, from fundamental concepts to advanced strateg | 7,976 | +12 |

[Back to top](#awesome-local-llm)

## Research

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [open-notebook](../r/lfnovo~open-notebook.md) | An Open Source implementation of Notebook LM with more flexibility and features | 43,464 | +271 |
| [SurfSense](../r/modsetter~surfsense.md) | Air-gapped, private AI for confidential documents. Open-source NotebookLM alternative that runs on your computer. Join o | 17,722 | +153 |
| [RD-Agent](../r/microsoft~rd-agent.md) | Research and development (R&D) is crucial for the enhancement of industrial productivity, especially in the AI era, wher | 16,036 | +128 |
| [gpt-researcher](../r/assafelovic~gpt-researcher.md) | An autonomous agent that conducts deep research on any data using any LLM providers | 31,423 | +109 |
| [Vane](../r/itzcrazykns~vane.md) | Vane is an AI-powered answering engine. | 38,732 | +68 |
| [local-deep-research](../r/learningcircuit~local-deep-research.md) |  ~95% on SimpleQA (e.g. Qwen3.6-27B on a 3090). Supports all local and cloud LLMs (llama.cpp, Ollama, Google, ...). 10+  | 9,927 | +51 |
| [local-deep-researcher](../r/langchain-ai~local-deep-researcher.md) | Fully local web research and report writing assistant | 9,447 | -1 |
| [maestro](../r/murtaza-nasir~maestro.md) | MAESTRO is an AI-powered research application designed to streamline complex research tasks. | 1,502 | -2 |

[Back to top](#awesome-local-llm)

## Retrieval-Augmented Generation

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [graphrag](../r/microsoft~graphrag.md) | A modular graph-based Retrieval-Augmented Generation (RAG) system | 37,583 | +379 |
| [graphiti](../r/getzep~graphiti.md) | Build Real-Time Knowledge Graphs for AI Agents | 34,076 | +200 |
| [RAG Techniques](../r/nirdiamant~rag_techniques.md) | This repository showcases various advanced techniques for Retrieval-Augmented Generation (RAG) systems. Each technique h | 30,951 | +113 |
| [LightRAG](../r/hkuds~lightrag.md) | [EMNLP2025] LightRAG: Simple and Fast Retrieval-Augmented Generation | 41,399 | +90 |
| [onyx](../r/onyx-dot-app~onyx.md) | Open Source AI Platform - AI Chat with advanced features that works with every LLM | 33,978 | +67 |
| [haystack](../r/deepset-ai~haystack.md) | Open-source AI orchestration framework for building context-engineered, production-ready LLM applications. Design modula | 27,353 | +30 |
| [pipeshub-ai](../r/pipeshub-ai~pipeshub-ai.md) | The open-source context layer for AI agents and enterprise AI search. Permission-aware search and cited answers across 3 | 4,236 | +14 |
| [claude-context](../r/zilliztech~claude-context.md) | Code search MCP for Claude Code. Make entire codebase the context for any coding agent. | 12,800 | +5 |
| [Controllable RAG Agent](../r/nirdiamant~controllable-rag-agent.md) | This repository provides an advanced Retrieval-Augmented Generation (RAG) solution for complex question answering. It us | 1,643 | +0 |
| [LangChain RAG Cookbook](https://github.com/lokeswaran-aj/langchain-rag-cookbook) | a collection of modular RAG techniques, implemented in LangChain + Python | 38 | +0 |
| [vanna](../r/vanna-ai~vanna.md) | 🤖 Chat with your SQL database 📊. Accurate Text-to-SQL Generation via LLMs using Agentic Retrieval 🔄. | 23,760 | -8 |
| [serviette](../r/pathwaycom~serviette.md) | A no-code RAG server that keeps answers in sync with your documents. Works with 8 vector databases. Built on Pathway. | 58,523 | -25 |
| [pathway](../r/pathwaycom~pathway.md) | Python ETL framework for stream processing, real-time analytics, LLM pipelines, and RAG. | 61,804 | -27 |

[Back to top](#awesome-local-llm)

## Security and Sandboxing

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [garak](../r/nvidia~garak.md) | the LLM vulnerability scanner | 13,810 | +866 |
| [OpenShell](../r/nvidia~openshell.md) | OpenShell is the safe, private runtime for autonomous AI agents. | 22,895 | +166 |
| [Guardrails](../r/nvidia-nemo~guardrails.md) | NeMo Guardrails is an open-source library for applying programmable safety and security controls to LLM and agentic appl | 7,905 | +146 |
| [CubeSandbox](../r/tencentcloud~cubesandbox.md) | Instant, Concurrent, Secure & Lightweight Sandbox for AI Agents. | 13,795 | +78 |
| [gguf-radar](../r/root0ne~gguf-radar.md) | Checks LLM model files for hidden malware and poisoned chat templates without running them, and builds clean copies of G | 1,081 | +41 |
| [OpenAPPA](../r/archestra-ai~openappa.md) | Deterministic guardrails that don't break agents | 1,706 | +2 |

[Back to top](#awesome-local-llm)

## Testing, Evaluation and Observability

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [langfuse](../r/langfuse~langfuse.md) | 🪢 Open source AI engineering platform: AI Gateway, agent observability, evals, and prompt/skill management, built on Op | 39,258 | +253 |
| [opik](../r/comet-ml~opik.md) | Debug, evaluate, and monitor your LLM applications, RAG systems, and agentic workflows with comprehensive tracing, autom | 23,746 | +37 |
| [giskard](../r/giskard-ai~giskard.md) | 🐢 Open-Source Evaluation & Testing library for LLM Agents | 6,040 | +13 |
| [agenta](../r/agenta-ai~agenta.md) | Agenta is a workspace where you and your team build agents and automations. | 5,024 | +12 |
| [openllmetry](../r/traceloop~openllmetry.md) | Open-source observability for your GenAI or LLM application, based on OpenTelemetry | 7,606 | +12 |
| [Evaluator](../r/nvidia-nemo~evaluator.md) | Open-source library for scalable, reproducible evaluation of AI models and benchmarks. | 373 | +3 |

[Back to top](#awesome-local-llm)

## Training and Fine-tuning

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [heretic](../r/p-e-w~heretic.md) | Training-free language model modification: Remove censorship, suppress slop, reduce sycophancy, and more | 50,476 | +690 |
| [trl](../r/huggingface~trl.md) | Train transformer language models with reinforcement learning. | 20,134 | +55 |
| [miles](../r/radixark~miles.md) | Miles is an enterprise-facing reinforcement learning framework for LLM and VLM post-training, forked from and co-evolvin | 3,577 | +34 |
| [sentence-transformers](../r/huggingface~sentence-transformers.md) | State-of-the-Art Embeddings, Retrieval, and Reranking | 19,449 | +26 |
| [slime](../r/thudm~slime.md) | slime is an LLM training framework for RL Scaling. | 8,993 | +23 |
| [Gym](../r/nvidia-nemo~gym.md) | Evaluate and improve AI agents: run agents on tasks, score every attempt, and use the results to optimize the agent or t | 1,470 | +20 |
| [OpenEnv](../r/meta-pytorch~openenv.md) | An interface library for RL post training with environments.  | 3,012 | +18 |
| [Kiln](../r/kiln-ai~kiln.md) | Build, Evaluate, and Optimize AI Systems. Includes evals, RAG, agents, fine-tuning, synthetic data generation, dataset m | 5,374 | +17 |
| [RL](../r/nvidia-nemo~rl.md) | Scalable toolkit for efficient model reinforcement | 2,226 | +13 |
| [OpenRLHF](../r/openrlhf~openrlhf.md) | An Easy-to-use, Scalable and High-performance Agentic RL Framework based on Ray (PPO & DAPO & REINFORCE++ &  VLM & TIS & | 10,251 | +12 |
| [SpecForge](../r/sgl-project~specforge.md) | Train speculative decoding models effortlessly and port them smoothly to SGLang serving. | 1,352 | +11 |
| [augmentoolkit](../r/e-p-armstrong~augmentoolkit.md) | Create Custom LLMs | 1,880 | +0 |

[Back to top](#awesome-local-llm)

## User Interfaces

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Open WebUI](../r/open-webui~open-webui.md) | User-friendly AI Interface (Supports Ollama, OpenAI API, ...) | 162,585 | +665 |
| [SillyTavern](../r/sillytavern~sillytavern.md) | LLM Frontend for Power Users. | 37,281 | +185 |
| [Page Assist](../r/n4ze3m~page-assist.md) | Use your locally running AI models to assist you in your web browsing | 8,413 | +14 |
| [TextGen](../r/oobabooga~textgen.md) | Open-source desktop app for local LLMs. Text, vision, tool-calling, OpenAI/Anthropic-compatible API. 100% private. | 47,779 | +6 |

[Back to top](#awesome-local-llm)

---
*Updated: 2026-12-31 | [View live site ↗](https://patrickclery.com/awesomer/l/local-llm/)*
