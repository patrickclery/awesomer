# Awesome Agent Harness

> An awesome list of Agent Harness engineering resources, including GitHub projects, tools, benchmarks, and practical guid

[Home](../README.md) | [Live site ↗](https://patrickclery.com/awesomer/l/agent-harness/) | [Source ↗](https://github.com/Picrew/awesome-agent-harness)

## Top 10 Trending

| # | Repo | Stars | 7d | 30d | 90d |
|---|------|-------|----|-----|-----|
| 1 | [Orca](../r/stablyai~orca.md) | 227,455 | +17,846 | +77,709 | +143,941 |
| 2 | [Matt Pocock Skills](../r/mattpocock~skills.md) | 363,040 | +6,460 | +26,109 | +88,749 |
| 3 | [ECC](../r/affaan-m~ecc.md) | 332,446 | +4,791 | +18,188 | +61,532 |
| 4 | [Future AGI](../r/future-agi~future-agi.md) | 8,391 | +4,259 | +6,087 | +6,283 |
| 5 | [DeepSeek Harness](../r/deepseek-ai~deepseek-harness.md) | 303,216 | +3,580 | +14,149 | +63,624 |
| 6 | [Superpowers](../r/obra~superpowers.md) | 346,405 | +3,298 | +16,068 | +52,237 |
| 7 | [Graphify](../r/graphify-labs~graphify.md) | 167,363 | +2,840 | +11,557 | +44,173 |
| 8 | [Hermes Agent](../r/nousresearch~hermes-agent.md) | 278,466 | +2,608 | +11,368 | +27,788 |
| 9 | [Anthropic Agent Skills](../r/anthropics~skills.md) | 213,918 | +2,424 | +10,765 | +34,532 |
| 10 | [OpenCode](../r/anomalyco~opencode.md) | 238,164 | +2,348 | +8,091 | +26,756 |

## Table of Contents

- [Context & Working-State Engineering](#context-working-state-engineering)
- [Essential Readings & Ecosystem Maps](#essential-readings-ecosystem-maps)
- [Evaluation Harnesses & Benchmarks](#evaluation-harnesses-benchmarks)
- [Execution Substrates & Sandboxing](#execution-substrates-sandboxing)
- [Guardrails, Security & Governance](#guardrails-security-governance)
- [Harness Architecture & Orchestration](#harness-architecture-orchestration)
- [Observability & Reliability Operations](#observability-reliability-operations)
- [Protocols, Tool Interfaces & Agent Contracts](#protocols-tool-interfaces-agent-contracts)
- [Reference Harness Implementations](#reference-harness-implementations)

## Context & Working-State Engineering

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Graphify](../r/graphify-labs~graphify.md) | Turn any codebase, with its docs, SQL schemas, configs, and PDFs, into a queryable knowledge graph. A /graphify skill fo | 167,363 | +2,840 |
| [Hindsight](../r/vectorize-io~hindsight.md) | Hindsight: Agent Memory That Learns | 77,341 | +1,173 |
| [Context Mode](../r/mksglu~context-mode.md) | Free, local plugin that keeps tool output out of your coding agent's context window. Sandbox and SQLite FTS5 search, 99% | 45,410 | +1,040 |
| [claude-mem](../r/thedotmack~claude-mem.md) | Persistent Context Across Sessions for Every Agent –  Captures everything your agent does during sessions, compresses it | 124,736 | +732 |
| [CodeGraph](../r/colbymchenry~codegraph.md) | Pre-indexed code knowledge graph, auto syncs on code changes, for Claude Code, Codex, Gemini, Cursor, OpenCode, AntiGrav | 81,542 | +532 |
| [Memori](../r/memorilabs~memori.md) | Memori is agent-native memory infrastructure. A LLM-agnostic layer that turns agent execution and conversation into stru | 19,373 | +414 |
| [Headroom](../r/headroomlabs-ai~headroom.md) | Compress tool outputs, logs, files, and RAG chunks before they reach the LLM. 20% fewer tokens for coding agents, 60-95% | 82,842 | +308 |
| [Mem0](../r/mem0ai~mem0.md) | The Memory Layer for AI Agents - Drop-in memory infrastructure for AI agents and apps. Context that persists. Built for  | 71,211 | +291 |
| [OpenViking](../r/volcengine~openviking.md) | Self-evolving Context Database for AI Agents. Unify Agent Memory, Knowledge RAG and Skills. | 44,335 | +284 |
| [Cognee](../r/topoteretes~cognee.md) | Cognee: AI Memory for Agents | 34,345 | +187 |
| [Beads](../r/gastownhall~beads.md) | Beads - A memory upgrade for your coding agent | 29,974 | +130 |
| [SkillOpt](../r/microsoft~skillopt.md) | SkillOpt is a text-space optimizer that trains reusable natural-language skills for frozen LLM agents through trajectory | 20,418 | +127 |
| [planning-with-files](../r/othmanadi~planning-with-files.md) | Planning with Files (PWF) is a Markdown planning skill for AI coding agents. Resume work after a context reset, keep par | 28,897 | +126 |
| [agentmemory](../r/rohitg00~agentmemory.md) | #1 Persistent memory for AI coding agents based on real-world benchmarks | 31,210 | +121 |
| [TencentDB Agent Memory](../r/tencentcloud~tencentdb-agent-memory.md) | TencentDB Agent Memory is a team-level memory hub for AI Agents — turning conversations, docs, and code into four reusab | 31,761 | +116 |
| [Engram](../r/gentleman-programming~engram.md) | Persistent memory system for AI coding agents. Agent-agnostic Go binary with SQLite + FTS5, MCP server, HTTP API, CLI, a | 8,774 | +96 |
| [MemPalace](../r/mempalace~mempalace.md) | The best-benchmarked open-source AI memory system. And it's free. | 61,216 | +87 |
| [EverOS](../r/evermind-ai~everos.md) | Shared, local-first Markdown memory for every AI agent — Claude Code, Codex, OpenClaw, Hermes, and DeepSeek Harness. | 14,244 | +73 |
| [code-review-graph](../r/tirth8205~code-review-graph.md) | Local-first code intelligence graph for MCP and CLI. Builds a persistent map of your codebase so AI coding tools read on | 33,345 | +62 |
| [MemOS](../r/memtensor~memos.md) | Self-evolving memory OS for LLM & AI Agents: ultra-persistent memory, hybrid-retrieval, and cross-task skill reuse, with | 12,738 | +38 |
| [Agent Skills for Context Engineering](../r/muratcankoylan~agent-skills-for-context-engineering.md) | A comprehensive collection of Agent Skills for context engineering, multi-agent architectures, and production agent syst | 18,599 | +28 |
| [memU](../r/nevamind-ai~memu.md) | Open-source personal memory for AI agents. One long-term memory shared by Claude Code, Codex, Cursor, OpenClaw and more. | 14,702 | +15 |
| [Trellis](../r/mindfold-ai~trellis.md) | The best agent harness. | 15,234 | +11 |
| [Context-Engineering Handbook](../r/davidkimai~context-engineering.md) | "Context engineering is the delicate art and science of filling the context window with just the right information for t | 9,348 | +7 |
| [Memorix](../r/avids2~memorix.md) | Local-first memory for AI coding agents. Use MCP to share project decisions, code context and lessons across 20+ coding  | 1,020 | +7 |
| [agentic-stack](../r/codejunkie99~agentic-stack.md) | One brain, many harnesses. Portable .agent/ folder (memory + skills + protocols) that plugs into Claude Code, Cursor, Wi | 2,336 | +6 |
| [CCPM](../r/automazeio~ccpm.md) | Project management skill system for Agents that uses GitHub Issues and Git worktrees for parallel agent execution. | 8,527 | +6 |
| [Awesome Context Engineering](../r/meirtz~awesome-context-engineering.md) |  🔥 Comprehensive survey on Context Engineering: from prompt engineering to production-grade AI systems. hundreds of pap | 3,361 | +4 |
| [ByteRover CLI](../r/campfirein~byterover-cli.md) | ByteRover CLI (brv) - The portable memory layer for  autonomous coding agents (formerly Cipher) | 4,946 | +2 |
| [Acontext](../r/memodb-io~acontext.md) | Agent Skills as a Memory Layer | 3,692 | +0 |
| [context-space](https://github.com/context-space/context-space) | Ultimate Context Engineering Infrastructure, starting from MCPs and Integrations | 812 | +0 |
| [sd0x-dev-flow](../r/sd0xdev~sd0x-dev-flow.md) | The harness layer for Claude Code — a reference implementation of harness engineering with hook-enforced dual review, st | 197 | +0 |

[Back to top](#awesome-agent-harness)

## Essential Readings & Ecosystem Maps

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [awesome-harness-engineering](../r/walkinglabs~awesome-harness-engineering.md) | 🛠️ Awesome tools & guides for harness engineering. | 4,952 | +18 |
| [awesome-agentic-patterns](../r/nibzard~awesome-agentic-patterns.md) | A curated catalogue of awesome agentic AI patterns | 5,158 | +15 |
| [awesome-mcp-servers](../r/wong2~awesome-mcp-servers.md) | A curated list of Model Context Protocol (MCP) servers | 4,439 | +3 |

[Back to top](#awesome-agent-harness)

## Evaluation Harnesses & Benchmarks

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Promptfoo](../r/promptfoo~promptfoo.md) | Test your prompts, agents, and RAGs. Red teaming/pentesting/vulnerability scanning for AI. Compare performance of GPT, C | 29,084 | +286 |
| [Harbor](../r/harbor-framework~harbor.md) | Framework for evaluating and improving agents  | 8,547 | +174 |
| [DeepEval](../r/confident-ai~deepeval.md) | The LLM Evaluation Framework | 20,565 | +110 |
| [lm-evaluation-harness](../r/eleutherai~lm-evaluation-harness.md) | A framework for few-shot evaluation of language models. | 14,792 | +57 |
| [RAGAS](../r/vibrantlabsai~ragas.md) | Supercharge Your LLM Application Evaluations 🚀 | 16,737 | +53 |
| [EvalScope](../r/modelscope~evalscope.md) | A streamlined and customizable framework for efficient large model (LLM, VLM, AIGC) evaluation and performance benchmark | 3,889 | +35 |
| [ClawBench](../r/tiger-ai-lab~clawbench.md) | Open-source benchmark for browser AI agents on daily tasks. | 1,468 | +30 |
| [tau2-bench](../r/sierra-research~tau2-bench.md) | τ-Bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains | 2,723 | +30 |
| [Terminal-Bench](../r/harbor-framework~terminal-bench.md) | Measuring and evolving with the frontier of agent work | 1,370 | +30 |
| [SWE-bench](../r/swe-bench~swe-bench.md) | SWE-bench: Can Language Models Resolve Real-world Github Issues? | 6,389 | +20 |
| [LangWatch](../r/langwatch~langwatch.md) | Open-Source Agent Observability & Evals for AI Platform teams. Trace, test, route and govern every agent & coding assist | 5,116 | +19 |
| [Meta-Harness](../r/stanford-iris-lab~meta-harness.md) | Official code for Meta-Harness (2603.28052) | 1,939 | +19 |
| [NeMo Gym](../r/nvidia-nemo~gym.md) | Evaluate and improve AI agents: run agents on tasks, score every attempt, and use the results to optimize the agent or t | 1,470 | +17 |
| [verifiers](../r/primeintellect-ai~verifiers.md) | Our library for RL environments + evals | 4,912 | +10 |
| [TheAgentCompany](https://github.com/TheAgentCompany/TheAgentCompany) | An agent benchmark with tasks in a simulated software company. | 848 | +7 |
| [Agent Reinforcement Trainer](../r/openpipe~art.md) | Agent Reinforcement Trainer: train multi-step agents for real-world tasks using GRPO. Give your agents on-the-job traini | 10,983 | +6 |
| [AgentBench](../r/thudm~agentbench.md) | A Comprehensive Benchmark to Evaluate LLMs as Agents (ICLR'24) | 3,872 | +6 |
| [Inspect Evals](../r/ukgovernmentbeis~inspect_evals.md) | Collection of evals for Inspect AI | 800 | +5 |
| [TEAQL Agent Kit](../r/teaql~teaql-agent-kit.md) | A model-driven harness for AI coding agents: semantic modeling, app generation, progressive API Assist and evidence-base | 2,838 | +5 |
| [Claw-Eval](../r/claw-eval~claw-eval.md) | Claw-Eval is an evaluation harness for evaluating LLM as agents. All tasks verified by humans. | 981 | +3 |
| [Agent Evaluation](https://github.com/awslabs/agent-evaluation) | A generative AI-powered framework for testing virtual agents. | 380 | +2 |
| [auto-harness](../r/neosigmaai~auto-harness.md) | Bring your own agent and build a self-improving agentic system. Automatically mine failures, optimize the agent harness, | 576 | +2 |
| [WebArena-Verified](https://github.com/ServiceNow/webarena-verified) | A verified version of the WebArena Benchmark | 74 | +1 |
| [WildClawBench](../r/internlm~wildclawbench.md) | An in-the-wild benchmark for AI agents in the production harness. | 541 | +1 |
| [HarnessBench](https://github.com/reacher-z/HarnessBench) | Benchmark for comparing agent harnesses on everyday online tasks — fixes the base model, varies the harness. Sister proj | 69 | +0 |
| [OpenHands Benchmarks](../r/openhands~benchmarks.md) | Evaluation harness for OpenHands V1. | 139 | +0 |
| [SWE-Bench Pro](../r/scaleapi~swe-bench_pro-os.md) | SWE-Bench Pro: Can AI Agents Solve Long-Horizon Software Engineering Tasks? | 585 | +0 |
| [WebArena](https://github.com/web-arena-x/webarena) | Code repo for "WebArena: A Realistic Web Environment for Building Autonomous Agents" | 1,658 | +0 |
| [WorkArena](../r/servicenow~workarena.md) | WorkArena: How Capable are Web Agents at Solving Common Knowledge Work Tasks? | 285 | +0 |

[Back to top](#awesome-agent-harness)

## Execution Substrates & Sandboxing

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [CUA](../r/trycua~cua.md) | Scale computer-use 2.0 with open-source drivers, cross-OS sandboxes, and benchmarks for training, evaluation, and data g | 37,497 | +524 |
| [agent-browser](../r/vercel-labs~agent-browser.md) | Browser automation CLI for AI agents | 57,133 | +365 |
| [OpenShell](../r/nvidia~openshell.md) | OpenShell is the safe, private runtime for autonomous AI agents. | 22,895 | +166 |
| [OpenSandbox](../r/opensandbox-group~opensandbox.md) | Secure, Fast, and Extensible Sandbox runtime for AI agents. | 18,716 | +104 |
| [Microsandbox](../r/superradcompany~microsandbox.md) | 🧱 local and cloud microVM for AI agents | 9,673 | +91 |
| [CubeSandbox](../r/tencentcloud~cubesandbox.md) | Instant, Concurrent, Secure & Lightweight Sandbox for AI Agents. | 13,795 | +78 |
| [E2B](../r/e2b-dev~e2b.md) | Open-source, secure environment with real-world tools for enterprise-grade agents. | 15,443 | +74 |
| [Browser Harness](../r/browser-use~browser-harness.md) | Let Claude Code, Codex or Cursor use your real Chrome, logged in as you. One prompt to set up. Open source, MIT. | 19,645 | +73 |
| [Sandcastle](../r/mattpocock~sandcastle.md) | Orchestrate sandboxed coding agents in TypeScript with sandcastle.run() | 9,701 | +59 |
| [Agent Sandbox](../r/kubernetes-sigs~agent-sandbox.md) | agent-sandbox enables easy management of isolated, stateful, singleton workloads, ideal for use cases like AI agent runt | 5,052 | +53 |
| [agent-infra sandbox](../r/agent-infra~sandbox.md) | All-in-One Sandbox for AI Agents that combines Browser, Shell, File, MCP and VSCode Server in a single Docker container. | 6,525 | +18 |
| [InsForge](../r/insforge~insforge.md) | The all-in-one, open-source backend platform for agentic coding. InsForge gives your coding agent database, auth, storag | 13,413 | +15 |
| [Judge0](../r/judge0~judge0.md) | Robust, fast, scalable, and sandboxed open-source online code execution system for humans and AI. | 4,551 | +6 |
| [SWE-ReX](../r/swe-agent~swe-rex.md) | Sandboxed code execution for AI agents, locally or on the cloud. Massively parallel, easy to extend. Powering SWE-agent  | 692 | +5 |
| [E2B Desktop Sandbox](../r/e2b-dev~desktop.md) | E2B Desktop Sandbox for LLMs. E2B Sandbox with desktop graphical environment that you can connect to any LLM for secure  | 1,594 | +3 |
| [Sandbox Agent](../r/rivet-dev~sandbox-agent.md) | A durable process per agent, with memory that survives restarts | 1,682 | +3 |
| [agentbox](../r/mattolson~agent-sandbox.md) | Secure local dev environment for collaboration with AI coding agents | 219 | +2 |
| [stakpak/agent](../r/stakpak~agent.md) | Ship your code, on autopilot. An open source agent that lives on your machines 24/7 and keeps your apps running. 🦀 | 1,929 | +2 |
| [AgentBay SDK](../r/agentbay-ai~wuying-agentbay-sdk.md) | The Cloud Sandbox Built for AI Agents | 1,149 | +1 |
| [AgentScope Runtime](../r/agentscope-ai~agentscope-runtime.md) | A production-ready runtime framework for agent apps with secure tool sandboxing, Agent-as-a-Service APIs, scalable deplo | 892 | +0 |
| [Capsule](../r/capsulerun~capsule.md) | Secure runtime to sandbox AI agent tasks. Run untrusted code in isolated WebAssembly environments. | 306 | +0 |
| [HexAgent](../r/unicomai~hexagent.md) | UniHarness (formerly HexAgent) – An agent harness that gives any LLM a computer to complete tasks the way humans do | 148 | +0 |
| [sandboxed.sh](../r/th0rgal~sandboxed.sh.md) | All your AI providers, machines, and agent harnesses in one place. Free & native | 741 | +0 |
| [terminal-bench-env](https://github.com/ucsb-mlsec/terminal-bench-env) | Environment layer for terminal-agent benchmark execution. | 70 | +0 |
| [OSS-Fuzz Gen](../r/google~oss-fuzz-gen.md) | LLM powered fuzzing via OSS-Fuzz. | 1,455 | -1 |
| [Tensorlake](../r/tensorlakeai~tensorlake.md) | Tensorlake is a serverless runtime for sandboxes and deploying background agentic applications | 1,056 | -1 |
| [Daytona](../r/daytonaio~daytona.md) | Daytona is a Secure and Elastic Infrastructure for Running AI-Generated Code | 71,021 | -27 |

[Back to top](#awesome-agent-harness)

## Guardrails, Security & Governance

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [OmniRoute](../r/diegosouzapw~omniroute.md) | ~11.8B free tokens a month. 541 providers, 78 with free access. 311 free models. One OpenAI-compatible endpoint. Smart r | 98,231 | +2,050 |
| [SkillSpector](../r/nvidia~skillspector.md) | Security scanner for AI agent skills. Detect vulnerabilities, malicious patterns, security risks, prompt injection, data | 31,316 | +810 |
| [LiteLLM](../r/berriai~litellm.md) | The fastest, litest AI Gateway. Rust core with Python SDK. Call 100+ LLM APIs in OpenAI (or native) format with cost tra | 66,463 | +805 |
| [AgentGateway](../r/agentgateway~agentgateway.md) | Next Generation Agentic Proxy for AI Agents and MCP servers | 7,162 | +131 |
| [nono](../r/always-further~nono.md) | agent runtime security - zero trust, zero setup, zero latency agent sandboxing | 5,670 | +68 |
| [Kong](../r/kong~kong.md) | 🦍 The API and AI Gateway | 44,592 | +48 |
| [ContextForge](../r/ibm~mcp-context-forge.md) | An AI Gateway, registry, and proxy that sits in front of any MCP, A2A, or REST/gRPC APIs, exposing a unified endpoint wi | 5,110 | +42 |
| [Agent Governance Toolkit](../r/microsoft~agent-governance-toolkit.md) | AI Agent Governance Toolkit — Policy enforcement, zero-trust identity, execution sandboxing, and reliability engineering | 6,883 | +28 |
| [Snyk Agent Scan](../r/snyk~agent-scan.md) | Security scanner for AI agents, MCP servers and agent skills. | 3,420 | +27 |
| [Higress](../r/higress-group~higress.md) | 🤖 AI Gateway \| AI Native API Gateway | 10,058 | +24 |
| [Portkey Gateway](../r/portkey-ai~gateway.md) | A blazing fast AI Gateway with integrated guardrails. Route to 1,600+ LLMs, 50+ AI Guardrails with 1 fast & friendly API | 13,581 | +24 |
| [Tracecat](../r/tracecathq~tracecat.md) | Open-source agentic security automation platform. | 3,988 | +20 |
| [OpenAI Realtime Agents](../r/openai~openai-realtime-agents.md) | This is a simple demonstration of more advanced, agentic patterns built on top of the Realtime API. | 7,069 | +11 |
| [CAI (Cybersecurity AI)](../r/aliasrobotics~cai.md) | Cybersecurity AI (CAI), the framework for AI Security | 9,919 | +9 |
| [Parlant](../r/emcie-co~parlant.md) | Parlant lets you build and operate reliable CX and support agents from your own AI coding agents. | 18,430 | +9 |
| [OpenAI CS Agents Demo](../r/openai~openai-cs-agents-demo.md) | Demo of a customer service use case implemented with the OpenAI Agents SDK | 6,650 | +8 |
| [Agent Vault](../r/infisical~agent-vault.md) | A HTTP credential proxy and vault for AI agents like Claude Code, OpenClaw, Hermes, custom agents + harnesses, and more. | 2,670 | +7 |
| [DefenseClaw](../r/cisco-ai-defense~defenseclaw.md) | Security Governance for Agentic AI | 945 | +5 |
| [Archestra](../r/archestra-ai~archestra.md) | Enterprise AI Platform with guardrails, MCP registry, gateway & orchestrator | 4,513 | +4 |
| [Plano](../r/katanemo~plano.md) | Plano is an AI-native proxy server and data plane for agentic apps. Smart LLM routing, observability, agent orchestratio | 7,164 | +4 |
| [Sponsio](../r/sponsiolabs~sponsio.md) | Deterministic safety solutions for probabilistic AI agents | 433 | +1 |
| [ClawManager](../r/yuan-lab-llm~clawmanager.md) | A Kubernetes-native control plane for AI agent instance management, with governed AI access, runtime orchestration, and  | 1,878 | +0 |
| [DashClaw](../r/ucsandman~dashclaw.md) | Remote approvals, policy checks, and execution evidence for unattended AI agents. | 321 | +0 |
| [Tandem](../r/frumu-ai~tandem.md) | Tandem is the authority layer between AI agents and company tools: runtime policy for tools, memory, approvals, and audi | 125 | +0 |
| [ClawKeeper](../r/safeai-lab-x~clawkeeper.md) | ClawKeeper: Comprehensive Safety Protection for OpenClaw Agents Through Skills, Plugins, and Watchers (aka The Norton fo | 1,020 | -1 |
| [Cordum](../r/cordum-io~cordum.md) | The action firewall for AI agents. Enforce policy and human approval before risky tool calls, shell commands, workflows, | 503 | -1 |
| [Haft](../r/m0n0x41d~haft.md) | Engineering decisions engine that know when they're stale. Frame, compare, decide — with evidence decay and parity enfor | 1,409 | -1 |

[Back to top](#awesome-agent-harness)

## Harness Architecture & Orchestration

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Orca](../r/stablyai~orca.md) | Orca lets you run a fleet of bots with your own subscription (e.g. Claude Code, Grok, Agy, Codex). Available on desktop, | 227,455 | +17,846 |
| [Matt Pocock Skills](../r/mattpocock~skills.md) | Skills for Real Engineers. Straight from my .agents directory. | 363,040 | +6,460 |
| [ECC](../r/affaan-m~ecc.md) | The agent harness performance optimization system. Skills, instincts, memory, security, and research-first development f | 332,446 | +4,791 |
| [Superpowers](../r/obra~superpowers.md) | An agentic skills framework & software development methodology that works. | 346,405 | +3,298 |
| [DeerFlow](../r/bytedance~deer-flow.md) | An open-source long-horizon SuperAgent harness that researches, codes, and creates. With the help of sandboxes, memories | 87,997 | +1,242 |
| [Addy's Agent Skills](../r/addyosmani~agent-skills.md) | Production-grade engineering skills for AI coding agents. | 127,646 | +1,085 |
| [gstack](../r/garrytan~gstack.md) | Ship agent-written code you can trust: review, QA, a destructive-command guard and PRs that carry their own evidence, fo | 146,642 | +1,037 |
| [Herdr](../r/herdrdev~herdr.md) | the runtime your coding agents live on | 57,021 | +711 |
| [Ruflo](../r/ruvnet~ruflo.md) | 🌊 The original agent harness. Deploy intelligent multi-player swarms, coordinate autonomous workflows, and build conver | 85,793 | +696 |
| [LangGraph](../r/langchain-ai~langgraph.md) | Build resilient agents. | 47,061 | +329 |
| [CrewAI](../r/crewaiinc~crewai.md) | Framework for orchestrating role-playing, autonomous AI agents. By fostering collaborative intelligence, CrewAI empowers | 62,433 | +224 |
| [OpenAI Agents SDK (Python)](../r/openai~openai-agents-python.md) | A lightweight, powerful framework for multi-agent workflows | 31,709 | +186 |
| [Symphony](../r/openai~symphony.md) | Symphony turns project work into isolated, autonomous implementation runs, allowing teams to manage work instead of supe | 28,775 | +160 |
| [Langflow](../r/langflow-ai~langflow.md) | Langflow is a powerful tool for building and deploying AI-powered agents and workflows. | 157,610 | +146 |
| [PydanticAI](../r/pydantic~pydantic-ai.md) | How Python does AI. Agents, realtime voice, image generation, embeddings. Every model, every interface, typed end to end | 22,033 | +129 |
| [deepagents](../r/langchain-ai~deepagents.md) | The batteries-included agent harness. | 32,332 | +111 |
| [Google ADK (Python)](../r/google~adk-python.md) | An open-source, code-first Python toolkit for building, evaluating, and deploying sophisticated AI agents with flexibili | 22,905 | +98 |
| [Buzz](../r/block~buzz.md) | A hive mind communication platform | 38,300 | +84 |
| [AionUi](../r/iofficeai~aionui.md) | Open-source 24/7 Cowork app for OpenClaw, Hermes, Claude Code, Codex, OpenCode and 20+ more CLI Agent \| Customize your a | 35,099 | +83 |
| [Microsoft Agent Framework](../r/microsoft~agent-framework.md) | A framework for building, orchestrating and deploying AI agents and multi-agent workflows with support for Python and .N | 566 | +83 |
| [Claude Code Router](../r/musistudio~claude-code-router.md) | One local control plane for every AI agent: route across models, fuse new capabilities, orchestrate tools, and stay full | 38,771 | +74 |
| [CloudCLI](../r/siteboon~claudecodeui.md) | Use Claude Code, OpenCode, Cursor CLI, and Codex on mobile and web with CloudCLI (aka Claude Code UI). CloudCLI is a fre | 15,181 | +67 |
| [Omnigent](../r/omnigent-ai~omnigent.md) | Omnigent is an open-source AI agent framework and meta-harness: orchestrate Claude Code, Codex, Cursor, Pi, and custom a | 11,998 | +65 |
| [oh-my-openagent](../r/code-yeongyu~oh-my-openagent.md) | OmO: Just type "mass ulw" keyword with your prompt. Now you are the master of graph engineering. | 71,677 | +52 |
| [Agno](../r/agno-agi~agno.md) | The proactive agent platform | 43,663 | +50 |
| [Archon](../r/coleam00~archon.md) | The first open-source harness builder for AI coding. Make AI coding deterministic and repeatable. | 24,243 | +50 |
| [QM](../r/yc-software~qm.md) | Multiplayer agent harness for teams | 16,752 | +46 |
| [VoltAgent](../r/voltagent~voltagent.md) | AI Agent Engineering Platform built on an Open Source TypeScript AI Agent Framework | 11,264 | +44 |
| [AX](../r/google~ax.md) | Agent Executor (AX) is Google's open agentic orchestration runtime | 15,450 | +43 |
| [Gas Town](../r/gastownhall~gastown.md) | Gas Town - multi-agent workspace manager | 19,235 | +41 |
| [Nexent](../r/modelengine-group~nexent.md) | Nexent is a zero-code platform for auto-generating production-grade AI agents using Harness Engineering principles — uni | 6,497 | +40 |
| [PraisonAI](../r/mervinpraison~praisonai.md) | Open-source Python framework for AI agent teams. Run them in Telegram, Discord, Slack or WhatsApp, on a schedule with sp | 10,657 | +40 |
| [Cloudflare Agents](../r/cloudflare~agents.md) | Build and deploy AI Agents on Cloudflare  | 6,357 | +36 |
| [Strands Agents](../r/strands-agents~harness-sdk.md) | Build an agent harness and control it end-to-end. Open-source SDK for production AI agents in Python & TypeScript - any  | 9,591 | +29 |
| [OpenAI Agents SDK (JS/TS)](../r/openai~openai-agents-js.md) | A lightweight, powerful framework for multi-agent workflows and voice agents | 4,185 | +25 |
| [Claude Squad](../r/smtg-ai~claude-squad.md) | Manage multiple AI terminal agents like Claude Code, Codex, OpenCode, and Amp. | 9,037 | +23 |
| [elizaOS](../r/elizaos~eliza.md) | Open source agentic operating system | 20,027 | +18 |
| [Semantic Kernel](../r/microsoft~semantic-kernel.md) | Integrate cutting-edge LLM technology quickly and easily into your apps | 28,925 | +17 |
| [Open Multi-Agent](../r/open-multi-agent~open-multi-agent.md) | Self-hosted TypeScript agent runtime with durable approvals and verifiable run records. Own it, approve it, audit it. | 7,209 | +16 |
| [ChatDev](../r/openbmb~chatdev.md) | ChatDev 2.0: Dev All through LLM-powered Multi-Agent Collaboration | 35,024 | +15 |
| [AIOS](../r/agiresearch~aios.md) | AIOS: AI Agent Operating System | 6,661 | +14 |
| [CAMEL](../r/camel-ai~camel.md) | 🐫 CAMEL: The first and the best multi-agent framework. Finding the Scaling Law of Agents. https://www.camel-ai.org | 18,175 | +13 |
| [oh-my-agent](../r/first-fluke~oh-my-agent.md) | Agent skills and specialist teams for Claude Code, Codex, Cursor and other coding agents. Load one skill or install doma | 1,557 | +13 |
| [Docker Agent](../r/docker~docker-agent.md) | AI Agent Builder and Runtime by Docker Engineering | 4,777 | +12 |
| [Hive](../r/aden-hive~hive.md) | Multi-Agent Harness for Production AI | 11,260 | +12 |
| [Scion](../r/googlecloudplatform~scion.md) | Experimental multi-agent orchestration testbed that runs isolated agent harnesses in containers, worktrees, and remote r | 2,266 | +11 |
| [tRPC-Agent-Go](../r/trpc-group~trpc-agent-go.md) | A Go framework for building production agent systems with graph workflows, tools, memory, A2A, AG-UI, MCP, evaluation, a | 2,003 | +11 |
| [Reef](../r/human-agent-society~reef.md) | Infrastructure for continually self‑improving agents | 7,623 | +10 |
| [Yao](../r/yaoapp~yao.md) | ✨ All your agents and workspaces in one place, on every device you own. Track tasks on a board, accessible from desktop, | 8,420 | +10 |
| [Flue](../r/withastro~flue.md) | The sandbox agent framework. | 8,758 | +8 |
| [Shannon](../r/kocoro-lab~shannon.md) | A production-oriented multi-agent orchestration framework. | 2,363 | +7 |
| [Chorus](../r/chorus-aidlc~chorus.md) | The Agent Harness for AI-Human Collaboration, inspired by the AI-DLC (AI-Driven Development Lifecycle) | 1,249 | +5 |
| [Apache Burr](../r/apache~burr.md) | Build applications that make decisions (chatbots, agents, simulations, etc...). Monitor, trace, persist, and execute on  | 2,623 | +4 |
| [Agent Squad](../r/2fastlabs~agent-squad.md) | Flexible and powerful framework for managing multiple AI agents and handling complex conversations | 7,825 | +3 |
| [LiteLLM Agent Control Plane](../r/litellm-labs~litellm-agent-control-plane.md) | 1 place to call all your agents - OpenCode, Hermes, Claude Managed Agents, Cursor Agents API, DeepAgents. | 1,353 | +2 |
| [mcp-agent](../r/lastmile-ai~mcp-agent.md) | Build effective agents using Model Context Protocol and simple workflow patterns | 8,614 | +2 |
| [Embabel Agent Framework](../r/embabel~embabel-agent.md) | Agent framework for the JVM. Pronounced Em-BAY-bel /ɛmˈbeɪbəl/ | 4,594 | +1 |
| [Go Micro](../r/micro~go-micro.md) |  An agent harness and service framework for Go. | 23,076 | +0 |
| [hankweave](../r/southbridgeai~hankweave-runtime.md) | Runtime for long-horizon agents | 174 | +0 |
| [NeMo Agent Toolkit](../r/nvidia~nemo-agent-toolkit.md) | The NVIDIA NeMo Agent toolkit is an open-source library for efficiently connecting and optimizing teams of AI agents. | 2,725 | +0 |
| [OmniCoreAgent](../r/omnirexflora-labs~omnicoreagent.md) | The Python runtime for unattended, governed agents—policy-checked before every action, idempotency-safe across crashes,  | 256 | +0 |
| [Water](../r/manthanguptaa~water.md) | The production-ready agent harness framework for Python | 342 | +0 |
| [deepagentsjs](../r/langchain-ai~deepagentsjs.md) | The batteries included agent harness. | 1,673 | -1 |
| [Pydantic AI Harness](../r/pydantic~pydantic-ai-harness.md) | Batteries for your Pydantic AI agent. | 950 | -2 |
| [cascadeflow](../r/lemony-ai~cascadeflow.md) | Cascading runtime for AI agents. Optimize cost, latency, quality, and policy decisions inside the agent loop. | 3,897 | -4 |
| [AutoGen](../r/microsoft~autogen.md) | A programming framework for agentic AI | 62,031 | -7 |

[Back to top](#awesome-agent-harness)

## Observability & Reliability Operations

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Future AGI](../r/future-agi~future-agi.md) | Open-source, end-to-end platform for evaluating, observing, and improving LLM and AI agent applications. Tracing · Evals | 8,391 | +4,259 |
| [MLflow](../r/mlflow~mlflow.md) | The open source AI engineering platform for agents, LLMs, and ML models. MLflow enables teams of all sizes to debug, eva | 30,919 | +878 |
| [Langfuse](../r/langfuse~langfuse.md) | 🪢 Open source AI engineering platform: AI Gateway, agent observability, evals, and prompt/skill management, built on Op | 39,258 | +253 |
| [Arize Phoenix](../r/arize-ai~phoenix.md) | AI Observability & Evaluation | 12,901 | +111 |
| [Opik](../r/comet-ml~opik.md) | Debug, evaluate, and monitor your LLM applications, RAG systems, and agentic workflows with comprehensive tracing, autom | 23,746 | +37 |
| [Laminar](../r/lmnr-ai~lmnr.md) | Laminar - open-source observability platform purpose-built for AI agents. YC S24. | 3,624 | +30 |
| [Desloppify](../r/peteromallet~desloppify.md) | Agent harness to make your slop code well-engineered and beautiful. | 4,336 | +22 |
| [AgentOps SDK](../r/agentops-ai~agentops.md) | Python SDK for AI agent monitoring, LLM cost tracking, benchmarking, and more. Integrates with most LLMs and agent frame | 6,054 | +13 |
| [Agenta](../r/agenta-ai~agenta.md) | Agenta is a workspace where you and your team build agents and automations. | 5,024 | +12 |
| [OpenLIT](../r/openlit~openlit.md) | Open-source intelligence layer for AI ROI: OpenTelemetry-native AI agent & LLM observability with evals, guardrails, pro | 3,192 | +12 |
| [OpenLLMetry](../r/traceloop~openllmetry.md) | Open-source observability for your GenAI or LLM application, based on OpenTelemetry | 7,606 | +12 |
| [Helicone](../r/helicone~helicone.md) | 🧊 Open source LLM observability platform. One line of code to monitor, evaluate, and experiment. YC W23 🍓 | 6,339 | +10 |
| [Coze Loop](../r/coze-dev~coze-loop.md) | Next-generation AI Agent Optimization Platform: Cozeloop addresses challenges in AI agent development by providing full- | 5,838 | +7 |
| [OpenInference](../r/arize-ai~openinference.md) | OpenTelemetry Instrumentation for AI Observability | 1,387 | +7 |
| [RagaAI Catalyst](../r/raga-ai-hub~ragaai-catalyst.md) | Python SDK for Agent AI Observability, Monitoring and Evaluation Framework. Includes features like agent, llm and tools  | 16,201 | +7 |
| [TruLens](../r/truera~trulens.md) | Evaluation and Tracking for LLM Experiments and AI Agents | 3,740 | +7 |
| [Agentic Harness Engineering](../r/china-qijizhifeng~agentic-harness-engineering.md) | Official AHE code — Agentic Harness Engineering: observability-driven automatic evolution of coding-agent harnesses (con | 1,025 | +6 |
| [Latitude](../r/latitude-dev~latitude-llm.md) | Open-source observability for AI agents. Find where your agents fail, dispatch your coding agent to fix it, and verify t | 4,781 | +3 |
| [claude-code-reverse](https://github.com/Yuyz0112/claude-code-reverse) | A Tool to Visualize Claude Code's LLM Interactions | 2,450 | +0 |
| [Judgeval](../r/judgmentlabs~judgeval.md) | The Continuous-Improvement Stack for Agents. Our environment data and evals power agent improvement and monitoring. | 1,073 | +0 |
| [TensorZero](../r/tensorzero~tensorzero.md) | TensorZero is an open-source LLMOps platform that unifies an LLM gateway, observability, evaluation, optimization, and e | 11,704 | +0 |

[Back to top](#awesome-agent-harness)

## Protocols, Tool Interfaces & Agent Contracts

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Anthropic Agent Skills](../r/anthropics~skills.md) | Public repository for Agent Skills | 213,918 | +2,424 |
| [AAS Core](../r/sickn33~agentic-awesome-skills.md) | 4,077+ reusable AI agent skills for Claude Code, Codex, Cursor and Gemini CLI. AAS Core adds local catalog discovery, ag | 56,096 | +1,137 |
| [skills](../r/vercel-labs~skills.md) | The open agent skills tool - npx skills | 45,891 | +986 |
| [GitHub Spec Kit](../r/github~spec-kit.md) | 💫 Toolkit to help you get started with SDD or any other process! | 157,721 | +971 |
| [Google Agent Skills](../r/google~skills.md) | Agent Skills for Google products and technologies | 28,029 | +823 |
| [Chrome DevTools MCP](../r/chromedevtools~chrome-devtools-mcp.md) | Chrome DevTools for coding agents | 65,047 | +597 |
| [Claude Code Plugins Directory](../r/anthropics~claude-plugins-official.md) | Official, Anthropic-managed directory of high quality Claude Code Plugins. | 51,014 | +487 |
| [Playwright MCP](../r/microsoft~playwright-mcp.md) | Playwright MCP server | 41,710 | +300 |
| [Vercel Agent Skills](../r/vercel-labs~agent-skills.md) | Vercel's official collection of agent skills | 36,583 | +247 |
| [Agent Skills Specification](../r/agentskills~agentskills.md) | Specification and documentation for Agent Skills | 28,589 | +202 |
| [DESIGN.md](../r/google-labs-code~design.md.md) | A format specification for describing a visual identity to coding agents. DESIGN.md gives agents a persistent, structure | 30,410 | +193 |
| [MCP Servers](../r/modelcontextprotocol~servers.md) | Model Context Protocol Reference Servers | 93,333 | +192 |
| [Awesome Copilot](../r/github~awesome-copilot.md) | Community-contributed instructions, agents, skills, and configurations to help you make the most of GitHub Copilot. | 42,588 | +184 |
| [OpenAI Codex Plugin for Claude Code](../r/openai~codex-plugin-cc.md) | Use Codex from Claude Code to review code or delegate tasks. | 36,325 | +172 |
| [Serena](../r/oraios~serena.md) | A powerful MCP toolkit for coding, providing semantic retrieval and editing capabilities  - the IDE for your agent | 32,652 | +160 |
| [GitHub MCP Server](../r/github~github-mcp-server.md) | GitHub's official MCP Server | 35,662 | +151 |
| [AGENTS.md](../r/agentsmd~agents.md.md) | AGENTS.md — a simple, open format for guiding coding agents | 26,307 | +112 |
| [MCP Python SDK](../r/modelcontextprotocol~python-sdk.md) | The official Python SDK for Model Context Protocol servers and clients | 25,346 | +99 |
| [FastMCP](../r/prefecthq~fastmcp.md) | 🚀 The fast, Pythonic way to build MCP servers and clients. | 29,186 | +79 |
| [Model Context Protocol](../r/modelcontextprotocol~modelcontextprotocol.md) | Specification and documentation for the Model Context Protocol | 10,055 | +51 |
| [MCP TypeScript SDK](../r/modelcontextprotocol~typescript-sdk.md) | The official TypeScript SDK for Model Context Protocol servers and clients | 14,033 | +47 |
| [MCP Toolbox for Databases](../r/googleapis~mcp-toolbox.md) | MCP Toolbox for Databases is an open source MCP server for databases. | 17,398 | +46 |
| [MCP Inspector](../r/modelcontextprotocol~inspector.md) | Deterministic testing tools for MCP servers | 11,606 | +44 |
| [.NET Agent Skills](../r/dotnet~skills.md) | Repository for skills to assist AI coding agents with .NET and C# | 6,668 | +42 |
| [Hugging Face Skills](../r/huggingface~skills.md) | Give your agents the power of the Hugging Face ecosystem | 11,599 | +42 |
| [mcp-use](../r/mcp-use~mcp-use.md) | The fullstack MCP framework to develop MCP Apps for ChatGPT / Claude & MCP Servers for AI Agents. | 11,122 | +27 |
| [SkillHub](../r/iflytek~skillhub.md) | Self-hosted, open-source agent skill registry for enterprises. Publish & version skill packages, govern with RBAC and au | 5,641 | +27 |
| [Agent Client Protocol](../r/agentclientprotocol~agent-client-protocol.md) |  A protocol for connecting any editor to any agent | 4,979 | +26 |
| [Microsoft Agent Skills](../r/microsoft~skills.md) | Skills, MCP servers, Custom Agents, Agents.md for SDKs to ground Coding Agents | 3,399 | +26 |
| [ACPX](../r/openclaw~acpx.md) | Headless CLI client for stateful Agent Client Protocol (ACP) sessions | 3,595 | +25 |
| [AWS MCP Servers](../r/awslabs~mcp.md) | Open source MCP Servers for AWS | 10,087 | +25 |
| [MCP Registry](../r/modelcontextprotocol~registry.md) | A community driven registry service for Model Context Protocol (MCP) servers. | 7,619 | +21 |
| [Microsoft MCP Servers](../r/microsoft~mcp.md) | Catalog of official Microsoft MCP (Model Context Protocol) server implementations for AI-powered data access and tool in | 3,967 | +15 |
| [Builder.io Agent Skills](../r/builderio~skills.md) | Skills for agents | 4,727 | +8 |
| [Microsoft Learn MCP](../r/microsoftdocs~mcp.md) | Official Microsoft Learn MCP Server and CLI tool – powering LLMs and AI agents with real-time, trusted Microsoft docs &  | 2,073 | +6 |
| [directories (rules and MCP indexes)](../r/leerob~directories.md) | Plugins from the Cursor community | 4,035 | +2 |
| [GitAgentProtocol](../r/open-gitagent~gitagent-protocol.md) | A framework-agnostic, git-native standard for defining AI agents | 3,190 | +2 |
| [OpenGAP](../r/open-gitagent~opengap.md) | A framework-agnostic, git-native standard for defining AI agents | 3,190 | +2 |
| [Atmosphere](../r/atmosphere~atmosphere.md) | Portable AI agent runtime for the JVM. One @Agent class runs on Spring AI, LangChain4j, Anthropic, or 9 more behind one  | 3,847 | +1 |
| [AGENT.md](https://github.com/agentmd/agent.md) | This repository defines AGENT.md, a standardized format that lets your codebase speak directly to any agentic coding too | 116 | -1 |
| [IBM MCP](../r/ibm~mcp.md) | A collection of Model Context Protocol (MCP) servers, clients and developer tools by IBM. | 422 | -1 |
| [LangChain MCP Adapters](../r/langchain-ai~langchain-mcp-adapters.md) | LangChain 🔌 MCP | 3,634 | -2 |

[Back to top](#awesome-agent-harness)

## Reference Harness Implementations

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [DeepSeek Harness](../r/deepseek-ai~deepseek-harness.md) | DeepSeek Harness: Everything is a Plugin. | 303,216 | +3,580 |
| [Hermes Agent](../r/nousresearch~hermes-agent.md) | The agent that grows with you | 278,466 | +2,608 |
| [OpenCode](../r/anomalyco~opencode.md) | The open source coding agent. | 238,164 | +2,348 |
| [OpenCodeReview](../r/alibaba~open-code-review.md) | Secure, fast, efficient, battle-tested at Alibaba's scale. Hybrid architecture code review tool: deterministic pipelines | 62,425 | +1,799 |
| [Paperclip](../r/paperclipai~paperclip.md) | The open-source app everyone uses to manage agents at work | 125,840 | +1,776 |
| [pi](../r/earendil-works~pi.md) | AI agent toolkit: unified LLM API, agent loop, TUI, coding agent CLI | 130,829 | +1,667 |
| [Codex CLI](../r/openai~codex.md) | Coding agent that runs in your terminal | 140,792 | +926 |
| [CLI-Anything](../r/hkuds~cli-anything.md) | "CLI-Anything: Making ALL Software Agent-Native" -- CLI-Hub: https://clianything.cc/ | 76,553 | +866 |
| [Multica](../r/multica-ai~multica.md) | The team workspace for coding agents. Connect Antigravity, Claude Code, Codex, and more to one shared board. Self-hostab | 62,578 | +855 |
| [OpenDesign](../r/nexu-io~open-design.md) | The 1st Collaborative AI Design Agent Workspace. Local-first and open source. Create motion, prototypes, websites, apps, | 114,210 | +760 |
| [Claude Code](../r/anthropics~claude-code.md) | Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster  | 161,064 | +702 |
| [Paseo](../r/getpaseo~paseo.md) | Orchestrate multiple coding agents from desktop and mobile | 29,477 | +628 |
| [OpenHands](../r/openhands~openhands.md) | 🙌 OpenHands: AI-Driven Development | 96,755 | +498 |
| [Browser Use](../r/browser-use~browser-use.md) | Stealth browser infrastructure for AI agents. | 124,749 | +495 |
| [OpenClaw](../r/openclaw~openclaw.md) | The AI that really does things. Any OS. Any Platform. The lobster way. 🦞  | 397,185 | +480 |
| [oh-my-pi](../r/can1357~oh-my-pi.md) | ⌥ Coding agent with the IDE wired in. Built by Stencil Labs. | 42,295 | +391 |
| [AI-DLC Workflows](../r/awslabs~aidlc-workflows.md) | AI-Driven Life Cycle (AI-DLC) adaptive workflow steering rules for AI coding agents | 7,670 | +328 |
| [jcode](../r/1jehuang~jcode.md) | High performance coding agent harness written in Rust, built for heavy multi-agent dev workflows | 24,300 | +312 |
| [Gemini CLI](../r/google-gemini~gemini-cli.md) | An open-source AI agent that brings the power of Gemini directly into your terminal. | 110,479 | +259 |
| [goose](../r/aaif-goose~goose.md) | an open source, extensible AI agent that goes beyond code suggestions - install, execute, edit, and test with any LLM | 58,416 | +254 |
| [learn-claude-code](../r/shareai-lab~learn-claude-code.md) | Bash is all you need -  A nano claude code–like 「agent harness」, built from 0 to 1 | 82,215 | +228 |
| [Claude Code Plugins: Orchestration and Automation](../r/wshobson~agents.md) | Marketplace of plugins, agents, skills, and commands for Claude Code, Codex, Cursor, OpenCode, Antigravity, GitHub Copil | 44,301 | +208 |
| [Learn Harness Engineering](../r/walkinglabs~learn-harness-engineering.md) | Harness engineering beginner tutorial, from 0 to 1 | 27,706 | +199 |
| [mini-swe-agent](../r/swe-agent~mini-swe-agent.md) | The 100 line AI agent that solves GitHub issues or helps you in your command line. Radically simple, no huge configs, no | 11,043 | +184 |
| [Qwen Code](../r/qwenlm~qwen-code.md) | Open-source AI coding agent for terminal, IDE, desktop, browser & chat — MCP, subagents, skills, multi-model (OpenAI/Ant | 31,730 | +177 |
| [Agent Orchestrator](../r/untrivial-ai~agent-orchestrator.md) | Plan, run and supervise fleets of agents from task to merged PR. Desktop (macOS, Windows, Linux) + iPhone & Android apps | 16,352 | +174 |
| [nanobot](../r/hkuds~nanobot.md) | Your lightweight open-source personal agent. | 51,134 | +164 |
| [CowAgent](../r/zhayujie~cowagent.md) | Open-source personal AI assistant & Agent Harness. Plans tasks, runs tools and skills, self-evolves with memory and know | 48,632 | +145 |
| [LobeHub](../r/lobehub~lobehub.md) | 🤯 LobeHub - Super-Agents on Your Team. Add super-agents to the chats your team already uses.They take on work by themse | 87,032 | +141 |
| [Cline](../r/cline~cline.md) | Autonomous coding agent as an SDK, IDE extension, or CLI assistant. | 72,464 | +134 |
| [Grok Build](../r/xai-org~grok-build.md) | SpaceXAI's coding agent harness and TUI. Fullscreen, mouse interactive, extensible. | 28,488 | +94 |
| [Superset](../r/superset-sh~superset.md) | Paradev is an open-source Codex App and Conductor alternative. Orchestrate an army coding agents in parallel with your o | 17,784 | +93 |
| [OpenHuman](../r/tinyhumansai~openhuman.md) | The fastest, cheapest, most efficient open-source agent harness. Run more than 500 agents on a $10 VPS. | 43,397 | +90 |
| [gptme](../r/gptme~gptme.md) | Your agent in your terminal, equipped with local tools: writes code, uses the terminal, browses the web. Make your own p | 4,605 | +75 |
| [Crush](../r/charmbracelet~crush.md) | Glamourous agentic coding for all 💘 | 29,910 | +74 |
| [Prime Agent](../r/primeintellect-ai~prime-agent.md) | A self-improving RLM agent for coding workflows and long-running autonomous tasks. | 23,380 | +74 |
| [Agent S](../r/simular-ai~agent-s.md) | Agent S: the state-of-the-art open source computer use agents | 13,388 | +70 |
| [aider](../r/aider-ai~aider.md) | aider is AI pair programming in your terminal | 50,658 | +70 |
| [Munder Difflin](../r/chaitanyagiri~munder-difflin.md) | Coolest app to use agents. A local, multi provider and open source grok bot alternative. Build custom worlds for your cl | 10,808 | +69 |
| [oh-my-claudecode](../r/yeachan-heo~oh-my-claudecode.md) | Teams-first Multi-agent orchestration for Claude Code | 41,481 | +61 |
| [OpenHarness](../r/hkuds~openharness.md) | "OpenHarness: Open Agent Harness with a Built-in Personal Agent--Ohmo!" | 16,401 | +54 |
| [ZeroClaw](../r/zeroclaw-labs~zeroclaw.md) | Fast, small, and fully autonomous AI personal assistant infrastructure, any OS, any platform — deploy anywhere, swap any | 33,958 | +54 |
| [Kilo Code](../r/kilo-org~kilocode.md) | Kilo is the all-in-one agentic engineering platform. Build, ship, and iterate faster with the most popular open source c | 28,450 | +51 |
| [Vibe Kanban](../r/bloopai~vibe-kanban.md) | Get 10X more out of Claude Code, Codex or any coding agent | 29,126 | +50 |
| [cmux](../r/manaflow-ai~cmux.md) | Open source Ghostty-based macOS terminal with vertical tabs and notifications for AI coding agents. Built for multitaski | 29,357 | +48 |
| [Compound Engineering](../r/everyinc~compound-engineering-plugin.md) | Official Compound Engineering plugin for Claude Code, Codex, Cursor, and more | 26,596 | +47 |
| [oh-my-codex](../r/yeachan-heo~oh-my-codex.md) | OmX - Oh My codeX: Your codex is not alone. Add hooks, agent teams, HUDs, and so much more. | 34,020 | +46 |
| [Open Interpreter](../r/openinterpreter~openinterpreter.md) | Free, open-source AI agent for your desktop and terminal. An alternative to Claude Cowork and ChatGPT Work that runs ope | 69,169 | +45 |
| [Yuxi](../r/xerrors~yuxi.md) | 可私有部署的多租户企业智能体基座：统一 RAG、知识图谱、多智能体、MCP/Skills、沙盒与权限管理。Yuxi = Cloud Agents + Knowledge RAG, Self-hosted knowledge agent pl | 7,923 | +40 |
| [AgentTeams](../r/agentscope-ai~agentteams.md) | An open-source Collaborative Multi-Agent OS for transparent, human-in-the-loop task coordination via Matrix rooms. | 6,460 | +38 |
| [Eigent](../r/eigent-ai~eigent.md) | Eigent: The Open Source and Free Alternative to Claude Cowork | 16,096 | +35 |
| [NanoClaw](../r/nanocoai~nanoclaw.md) | Your own always-on AI assistant: self-hosted, open source, lightweight. Each agent runs in its own container on your mac | 31,379 | +35 |
| [Google Agents CLI](../r/google~agents-cli.md) | The CLI and skills that turn any coding assistant into an expert at creating, evaluating, and deploying AI agents on Goo | 6,673 | +34 |
| [SWE-agent](../r/swe-agent~swe-agent.md) | SWE-agent takes a GitHub issue and tries to automatically fix it, using your LM of choice. It can also be employed for o | 21,057 | +30 |
| [Open SWE](../r/langchain-ai~open-swe.md) | An Open-Source Asynchronous Coding Agent | 11,378 | +26 |
| [OSAURUS](../r/osaurus-ai~osaurus.md) | Own your AI. The open-source agent harness for macOS. Run local or cloud models with persistent memory, skills, tools, a | 8,363 | +25 |
| [GitHub Copilot CLI](../r/github~copilot-cli.md) | GitHub Copilot CLI brings the power of Copilot coding agent directly to your terminal.  | 11,622 | +15 |
| [Webwright](../r/microsoft~webwright.md) | A simple SWE-style browser+desktop agent framework that achieves SOTA results on long-horizon CUA tasks | 6,138 | +14 |
| [DeepCode](../r/hkuds~deepcode.md) | "DeepCode: Open Agentic Coding (Agent Harness & Loop Engineering & Multi-Agent Orchestration)" | 16,962 | +12 |
| [Harness](../r/revfactory~harness.md) | A meta-skill that designs domain-specific agent teams, defines specialized agents, and generates the skills they use. | 9,492 | +12 |
| [GitHub Copilot SDK](../r/github~copilot-sdk.md) | Multi-platform SDK for integrating GitHub Copilot Agent into apps and services | 10,811 | +9 |
| [Pilot Shell](../r/maxritter~pilot-shell.md) | Software factories as code for AI coding agents. Define the stages, checks and approvals in your repository. QualityLaye | 2,199 | +9 |
| [holaOS](../r/holaboss-ai~holaos.md) | Open-source agentic workspace enterprises can make their own. Connect the systems you already run — 100+ integrations, M | 11,261 | +8 |
| [SuperClaude Framework](../r/superclaude-org~superclaude_framework.md) | A configuration framework that enhances Claude Code with specialized commands, cognitive personas, and development metho | 24,037 | +8 |
| [Open Cowork](../r/opencoworkai~open-cowork.md) | Open-source AI agent desktop app for Windows & macOS. One-click install Claude Code, MCP tools, and Skills — with sandbo | 2,330 | +7 |
| [Claude Code Harness](../r/chachamaru127~claude-code-harness.md) | Claude Code Dedicated Development Harness - Achieving High-Quality Development Through an Autonomous Plan→Work→Review Cy | 3,255 | +6 |
| [MateClaw](../r/matevip~mateclaw.md) | 🤖 MateClaw — Your second brain with Multi-Agent Orchestration, MCP Protocol, Skills & Memory, Dream, and Multi-Channel  | 1,237 | +6 |
| [OpenManus](../r/foundationagents~openmanus.md) | No fortress, purely open ground.  OpenManus is Coming. | 59,122 | +6 |
| [mini-coding-agent](../r/rasbt~mini-coding-agent.md) | Minimal and readable coding agent harness implementation in Python to explain the core components of coding agents. | 1,291 | +5 |
| [CodeWhale](../r/hmbown~codewhale.md) | Open-source agent for terminal, web, and desktop. Contributions always welcome! | 41,310 | +4 |
| [Kimchi](../r/getkimchi~kimchi.md) | Terminal coding agent powered by Kimchi's multi-model orchestration  | 2,312 | +4 |
| [Open Claude Cowork](../r/devagentforge~open-claude-cowork.md) | OpenSource Claude Cowork. A desktop AI assistant that helps you with programming, file management, and any task you can  | 3,396 | +4 |
| [thClaws](../r/thclaws~thclaws.md) | Open-source AI agent harness in native Rust — GUI, CLI, headless, and webapp from one binary. Multi-provider, MCP, skill | 1,295 | +4 |
| [Maestro](../r/runmaestro~maestro.md) | Agent Orchestration Command Center | 3,701 | +3 |
| [Amazon Bedrock AgentCore Samples](../r/awslabs~agentcore-samples.md) | Amazon Bedrock Agentcore accelerates AI agents into production with the scale, reliability, and security, critical to re | 3,609 | +2 |
| [Devika](https://github.com/stitionai/devika) | Devika is the first open-source implementation of an Agentic Software Engineer. Initially started as an open-source alte | 19,540 | +2 |
| [CheetahClaws](../r/saferl-lab~cheetahclaws.md) | CheetahClaws: Scaling the harness in agentic ai | 804 | +1 |
| [Dexto](../r/truffle-ai~dexto.md) | Agent harness and tookit for building AI agents and agentic applications. CLI and SDKs included | 662 | +1 |
| [CUGA](../r/cuga-project~cuga-agent.md) | CUGA is an open-source generalist agent harness for the enterprise, supporting complex task execution on web and APIs, O | 1,222 | +0 |
| [Flock](../r/onelevenvy~flock.md) | A desktop multi-agent harness built with Rust, Tauri, and React, powered by langgraph-rust. | 1,133 | +0 |
| [Utah](../r/inngest~utah.md) | Universally Triggered Agent Harness - An OpenClaw-like Inngest-powered personal agent | 139 | +0 |
| [codex-autorunner](../r/git-on-my-level~codex-autorunner.md) | Meta-harness that treats tickets as the control plane for long-running coding agents, with queue execution, hub UI, and  | 879 | -1 |
| [IronClaw](../r/nearai~ironclaw.md) | IronClaw is an Agent OS focused on privacy, security and extensibility | 12,723 | -1 |
| [OpenClaw.NET](../r/clawdotnet~openclaw.net.md) | Self-hosted Enterprise and Personal  AI + agent runtime in .NET (NativeAOT-friendly) | 542 | -1 |
| [OpenFang](../r/rightnow-ai~openfang.md) | Open-source Agent Operating System | 18,287 | -1 |
| [Agent TARS](../r/bytedance~ui-tars-desktop.md) | The Open-Source Multimodal AI Agent Stack: Connecting Cutting-Edge AI Models and Agent Infra | 39,592 | -2 |
| [TinyAGI](../r/tinyagi~tinyagi.md) | TinyAGI is the agent teams orchestrator for One Person Company. (fka TinyClaw) | 3,638 | -2 |
| [Claw Code](../r/ultraworkers~claw-code.md) | An agent-managed museum exhibit, built in Rust with Gajae-Code / LazyCodex — developed and maintained with no human inte | 194,032 | -4 |
| [1Code](../r/21st-dev~1code.md) | Orchestration layer for coding agents (Claude Code, Codex) | 5,543 | -5 |
| [ML Intern](../r/huggingface~ml-intern.md) | Archived — ML Intern is no longer maintained. Continue with HuggingChat. | 10,733 | -5 |
| [Aperant](../r/andymik90~aperant.md) | Autonomous multi-session AI coding | 14,630 | -8 |
| [DeepSeek-Reasonix](../r/esengine~deepseek-reasonix.md) | A reliable coding agent for complex software engineering tasks. | 35,808 | -39 |

[Back to top](#awesome-agent-harness)

---
*Updated: 2026-12-31 | [View live site ↗](https://patrickclery.com/awesomer/l/agent-harness/)*
