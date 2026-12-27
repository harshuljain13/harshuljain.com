export const profile = {
  name: 'Harshul Jain',
  role: 'Senior Software Engineer, Audible',
  /** H1 — split across two lines in the hero */
  headline: ['ML and AI Infrastructure', 'at production scale'],
  tagline:
    'Senior Software Engineer at Audible, building ML and LLM infrastructure at production scale — and open-sourcing what I learn along the way.',
  belief:
    'I believe AI infrastructure should be open. The hard-won lessons from running it at scale belong in public.',
  bioShort:
    'ML and LLM infrastructure at production scale: real-time fraud detection, content intelligence, GenAI semantic search for 10M+ customers, and a feature store at 100K TPS.',
  bioLong: [
    'I am a Senior Software Engineer at Audible, where I build and lead ML and LLM infrastructure at scale.',
    'My work started with a real-time fraud detection platform on Kinesis and Flink that caught abuse in seconds, protected critical audio assets, and drove over $2M in ARR impact. I then led content intelligence pipelines producing browse nodes, topic vectors, writing-style signals, content segmentation, reviews, PDP features, and book tags — powering ML experiences across Audible.',
    'From there I moved into GenAI infrastructure, leading the control and data-storage layer for Audible’s semantic search platform, now serving 10M+ customers across hundreds of datasets. Today I lead Audible’s real-time ML feature store: thousands of features, hundreds of datasets, 20+ use cases, 100K TPS — and the real-time customer representation systems bringing LLMs into recommenders at scale.',
    'Outside Audible I write and teach about LLM inference infrastructure. I author “LLM Inference at Scale”, an open-source benchmark-driven handbook, delivered a two-hour workshop at the AI Engineer World’s Fair, speak at ODSC and the AI Engineer Code Summit, and give guest lectures at NYU. I also build AgentShip, an open-source framework for production AI agents — Terraform for agentic harnesses.',
  ],
  email: 'harshuljain1393@gmail.com',
  links: {
    github: 'https://github.com/harshuljain13',
    scholar: 'https://scholar.google.com/citations?user=m5AnZ-wAAAAJ',
    substack: 'https://harshuljain.substack.com',
    linkedin: 'https://www.linkedin.com/in/hjain1393',
    x: 'https://x.com/hj1393',
    handbook: 'https://github.com/harshuljain13/llm-inference-at-scale',
    alphaxiv: 'https://www.alphaxiv.org/@harshul-jain',
    openreview: 'https://openreview.net/profile?id=~Harshul_Jain1',
    orcid: 'https://orcid.org/0009-0005-8083-5108',
    sessionize: 'https://sessionize.com/harshul-jain/',
    codementor: 'https://www.codementor.io/@harshul1610',
    topmate: 'https://topmate.io/harshuljain13',
  },
};

export type ProfileLink = { label: string; href: string; handle: string };

/** Public profiles, grouped for the "Elsewhere" block. */
export const elsewhere: { group: string; links: ProfileLink[] }[] = [
  {
    group: 'Research',
    links: [
      { label: 'Google Scholar', href: profile.links.scholar, handle: 'm5AnZ-wAAAAJ' },
      { label: 'ORCID', href: profile.links.orcid, handle: '0009-0005-8083-5108' },
      { label: 'OpenReview', href: profile.links.openreview, handle: '~Harshul_Jain1' },
      { label: 'alphaXiv', href: profile.links.alphaxiv, handle: '@harshul-jain' },
    ],
  },
  {
    group: 'Code & writing',
    links: [
      { label: 'GitHub', href: profile.links.github, handle: 'harshuljain13' },
      { label: 'Substack', href: profile.links.substack, handle: 'harshuljain' },
    ],
  },
  {
    group: 'Speaking & mentoring',
    links: [
      { label: 'Sessionize', href: profile.links.sessionize, handle: 'harshul-jain' },
      { label: 'Codementor', href: profile.links.codementor, handle: '@harshul1610' },
      { label: 'Topmate', href: profile.links.topmate, handle: 'harshuljain13' },
    ],
  },
  {
    group: 'Social',
    links: [
      { label: 'LinkedIn', href: profile.links.linkedin, handle: 'hjain1393' },
      { label: 'X', href: profile.links.x, handle: '@hj1393' },
    ],
  },
];

export const profileLinks: ProfileLink[] = elsewhere.flatMap(g => g.links);

/** Production-scale impact — the numbers that do the persuading. */
export const impact = [
  { value: '10M+', label: 'customers on GenAI semantic search' },
  { value: '100K', label: 'TPS on the real-time feature store' },
  { value: '20+',  label: 'ML use cases in production' },
  { value: '$2M+', label: 'ARR impact from fraud detection' },
];

export type Talk = {
  /** URL slug — the talk detail page lives at /talks/<slug> */
  slug: string;
  venue: string;
  title: string;
  date: string;
  kind: 'talk' | 'workshop' | 'guest-lecture' | 'invited';
  location?: string;
  logo: string;
  /** gradient classes for the carousel tile */
  tile: string;
  /** background colour matching the conference's own site */
  brandBg: string;
  /** whether that background is dark (logo renders light) or light */
  brandFg: 'light' | 'dark';
  /** YouTube video ID — '' until the recording is published */
  youtubeId?: string;
  /** The video still already shows the event logo, so the card skips its logo overlay. */
  stillHasLogo?: boolean;
  /** Second the embed starts at (skips intros). */
  start?: number;
  /** 2–3 line teaser shown on the landing-page card. */
  summary?: string;
  /** Video chapters: [seconds, label]. Rendered as seekable links on the talk page. */
  chapters?: [number, string][];
  /** Slides, code, papers and other links for the talk page. */
  resources?: { label: string; href: string }[];
  /** Session abstract. Paste the Sessionize description here. */
  description?: string;
  /** Extra paragraphs below the abstract (takeaways, context). */
  body?: string[];
  /** Topic hashtags shown on the talk page. */
  hashtags?: string[];
  /** Co-presenters, if any. */
  withSpeakers?: string[];
  /** Link to the Sessionize / official session page. */
  sessionUrl?: string;
};

export const talks: Talk[] = [
  {
    slug: 'aie-worlds-fair-llm-inference-at-scale',
    venue: "AI Engineer World's Fair",
    title: 'Deep dive on LLM Inference at Scale',
    date: '2026',
    kind: 'invited',
    location: 'San Francisco',
    logo: '/logos/aie.svg',
    brandBg: '#000000',
    brandFg: 'light',
    tile: 'from-sky-500 to-cyan-400',
    youtubeId: 'y2W4FNAuPEA',
    withSpeakers: ['Tanmay Sah'],
    summary:
      'Why KV cache, not compute, breaks LLM serving. GPU memory math from first principles, then model-side (quantization, GQA/MLA, FlashAttention) and serving-side (paged attention, continuous batching, prefix caching) fixes — each benchmarked.',
    description: `A single token of KV cache on Mistral 7B costs 131 KB. Multiply that by 16,000 tokens of context and 80 concurrent users and the cache alone wants 42 GB of GPU memory — which is why requests start failing on a 24 GB card. This workshop builds that number up from first principles.

It opens on three symptoms every team hits: memory that climbs with context length, time to first token that degrades as prompts grow, and throughput that collapses because a naive server answers requests one after another. The rest of the session explains what causes each one, working down through the inference pipeline into the attention layer, then into how a GPU splits its memory between fixed model weights and the cache that has to grow.

Optimization is then split in two. Tanmay takes the model side: quantization, multi-head through multi-query, grouped-query and latent attention, then FlashAttention and tiling. Harshul takes the serving side: paged attention borrowed from OS paging, continuous batching, prefix caching and KV quantization, each benchmarked against a plain baseline.

It closes on engine selection: no statistical difference between vLLM and SGLang on standard workloads, but a 3–4× gap once agentic branching enters the picture.`,
    chapters: [
      [0, 'Introductions and what the workshop covers'],
      [163, 'What LLM inference is, and why it costs so much'],
      [321, 'The repo, the slides, and the free GPU notebooks'],
      [503, 'Three pain points: memory, first token, throughput'],
      [738, 'Foundations: the pipeline and the attention layer'],
      [893, 'KV cache math and how GPU memory divides'],
      [1241, 'Prefill and decode, and why decode is memory bound'],
      [1721, 'Throughput, concurrency, and the trade-off triangle'],
      [2042, 'The capacity calculator and picking a GPU'],
      [2230, 'Model optimization: quantization and attention variants'],
      [2884, 'FlashAttention, the scorecard, and a demo'],
      [3614, 'Serving optimizations: paging, batching, caching'],
      [3972, 'Benchmarking vLLM, and speculative decoding'],
      [4647, 'vLLM vs SGLang, choosing an engine, what to study next'],
    ],
    resources: [
      { label: 'Slides & notebooks — LLM Inference at Scale', href: 'https://github.com/harshuljain13/llm-inference-at-scale' },
    ],
    sessionUrl: 'https://ai.engineer/talks/y2W4FNAuPEA-youtube-5e3b6590220846c1c316',
    hashtags: ['LLMInference', 'vLLM', 'KVCache', 'GPUServing', 'AIInfra'],
  },
  {
    slug: 'aie-code-summit-self-hosted-llm-say-no',
    venue: 'AI Engineer Code Summit',
    title: 'Your Self-Hosted LLM Needs to Say No',
    date: '2026',
    kind: 'talk',
    location: 'San Francisco',
    logo: '/logos/aie-code-summit.svg',
    brandBg: '#0A0A0A',
    brandFg: 'light',
    tile: 'from-amber-400 to-orange-500',
    youtubeId: 'ntVpbyDTYaQ',
    withSpeakers: ['Parv Khatri'],
    summary:
      'Coding agents fan out, retry and burst — and a self-hosted LLM will accept every request. The case for admission control: refusing work before it reaches the GPU, drawn from 55 systems papers and eight production incidents.',
    description: `Coding agents fan out, retry and burst, and if they hit an LLM you host yourself, your inference layer will happily accept every request and bury the ones you needed first.

This talk makes the case for admission control: deciding what to refuse before it reaches the GPU. Drawing on a review of 55 systems papers and eight real production incidents, it shares five questions to ask any admission policy before you deploy it, and a checklist you can use right away.`,
    resources: [
      { label: 'Paper — Admission Control for LLM Inference Serving: A Systematic Review', href: 'https://doi.org/10.20944/preprints202611.1079.v1' },
      { label: 'AdmitPerf — admission control benchmark harness', href: 'https://github.com/harshuljain13/AdmitPerf' },
      { label: 'Admission Control Policies Survey', href: 'https://github.com/harshuljain13/AdmissionControlPolicies-Survey' },
    ],
    hashtags: ['AdmissionControl', 'LLMServing', 'Reliability', 'SelfHosted'],
  },
  {
    slug: 'ai-context-runtime-agnostic-agents',
    venue: 'MCP Conference, AI Context Series',
    title: 'Beyond Frameworks: Building Runtime-Agnostic AI Agents',
    date: 'Mar 2026',
    kind: 'talk',
    logo: '/logos/ai-context.svg',
    brandBg: '#0D1117',
    brandFg: 'light',
    tile: 'from-violet-500 to-fuchsia-500',
    summary:
      'Separate what an agent does from how it executes. Patterns from AgentShip for swapping ADK and LangGraph, and plugging in MCP tools, memory and observability without rewriting agent code.',
    description: `AI agent frameworks are proliferating: Google ADK, LangGraph, OpenAI Agents SDK, CrewAI, each with distinct paradigms, tool interfaces and deployment models. Tool standards like MCP, memory layers like mem0 and Supermemory, and observability platforms like LangFuse and Opik are emerging to solve interoperability, but adoption remains fragmented. Teams spend months building on one framework with tightly coupled memory, observability and tooling, only to find they need capabilities from another. The result: rewrites, lock-in and production delays.

This talk introduces runtime-agnostic agent architecture. Instead of coupling agent logic to a framework, separate what the agent does from how it executes: write the agent once, run it on any engine, and integrate tools and memory through standardized abstractions.

Drawing from AgentShip, an open-source production layer for AI agents:
• Pluggable engine pattern: an AgentEngine abstraction that swaps ADK for LangGraph (or future runtimes) without touching agent code
• MCP integration layer: standardized tool discovery and invocation, making tools portable across frameworks
• Pluggable memory: short- and long-term memory with custom implementations, mem0, Supermemory or in-memory stores
• Pluggable observability: framework-agnostic tracing with LangFuse, Opik or custom backends
• Declarative agent configuration: YAML definitions that remove framework-specific boilerplate
• Unified streaming and sessions: consistent behavior across engines, three streaming modes, pluggable session storage
• Agent-to-agent orchestration: hierarchical workflows where sub-agents become tools

The demo is a health AI assistant where a primary agent orchestrates five specialized sub-agents for conversation analysis, medical reports and action tracking, all on interchangeable backends.`,
    resources: [{ label: 'AgentShip on GitHub', href: 'https://github.com/Agent-Ship/agent-ship' }],
    hashtags: ['AIAgents', 'AgentShip', 'MCP', 'LangGraph', 'GoogleADK'],
  },
  {
    slug: 'cncf-mcp-security',
    venue: 'KubeCon + CloudNativeCon North America 2026',
    title: 'Securing the Agentic Tool Layer: A Runtime Defense Framework for MCP Agent Deployments',
    date: '2026',
    kind: 'talk',
    logo: '/logos/kubecon-na-2026.svg',
    brandBg: '#FFFFFF',
    brandFg: 'dark',
    tile: 'from-indigo-500 to-blue-500',
    youtubeId: 'MqFxT2ezR3Y',
    start: 206,
    withSpeakers: ['Saurabh Yergattikar'],
    summary:
      'MCP agents get hijacked through the tools they already trust. A threat taxonomy from 80+ SAFE-MCP techniques, and a runtime proxy that cut tool-poisoning success from 74% to under 9% at under 120 ms per call.',
    description: `Most LLM safety work guards the user prompt. MCP agents face a different problem: the attack arrives through the tools the agent already trusts. A poisoned tool description, a hidden instruction in a tool response, or a malicious server pulled from a public registry can hijack an agent without ever touching the user.

This session walks through a threat taxonomy built from 80+ techniques catalogued under SAFE-MCP, a Linux Foundation / OpenSSF project, then shows a runtime proxy that validates tool calls and responses inline, with no changes to the agent or server. In red-team testing across five model backends, it cut tool-poisoning success from 74% to under 9% and indirect injection from 47% to under 6%, adding under 120 ms per call.

Attendees leave with a concrete defense architecture, the false-positive tradeoffs that matter in production, and what to vet before approving an MCP server for their stack.`,
    resources: [
      { label: 'SAFE-MCP — threat technique catalogue', href: 'https://github.com/SAFE-MCP/safe-mcp' },
    ],
    hashtags: ['MCP', 'AgentSecurity', 'SAFEMCP', 'RedTeaming', 'CloudNative'],
  },
  {
    slug: 'odsc-west-sf-serving-llms-efficiently',
    venue: 'ODSC AI West 2026',
    title: 'Serving LLMs Efficiently: A Hands-On Journey from Single-GPU Basics to Distributed Inference',
    date: '2026',
    kind: 'workshop',
    location: 'San Francisco',
    logo: '/logos/odsc.png',
    brandBg: '#0E1B2A',
    brandFg: 'light',
    tile: 'from-emerald-500 to-teal-400',
    youtubeId: 'zS014DrYC0k',
    stillHasLogo: true,
    withSpeakers: ['Tanmay Sah'],
    summary:
      'A two-hour hands-on training on making LLMs faster without adding GPUs: memory bandwidth, KV cache and quantization on one GPU, then prefill/decode disaggregation, NVIDIA Dynamo, llm-d and Kubernetes at cluster scale.',
    description: `Why is LLM inference so expensive, and how do you make large language models run faster without simply adding more GPUs?

This hands-on training breaks down the engineering behind efficient LLM serving, from single-GPU optimization to distributed inference at scale. It covers GPU memory bandwidth, KV cache optimization, quantization, and practical techniques for cutting inference latency and cost with vLLM and SGLang.

Through guided demos, it then explains how distributed inference works: prefill/decode disaggregation, NVIDIA Dynamo, llm-d and Kubernetes.

Attendees leave knowing how to estimate GPU requirements, reduce serving costs, and scale inference from a single GPU to a production cluster.`,
    hashtags: ['LLMInference', 'LLMServing', 'vLLM', 'DistributedInference', 'Kubernetes'],
  },
  {
    slug: 'nyu-llm-inference-basics-to-advanced',
    venue: 'NYU',
    title: 'LLM Inference: From Basics to Advanced',
    date: '2026',
    kind: 'guest-lecture',
    location: 'New York',
    logo: '/logos/nyu.svg',
    brandBg: '#57068C',
    brandFg: 'light',
    tile: 'from-violet-500 to-purple-500',
    withSpeakers: ['Parv Khatri'],
    summary:
      'A 100-minute NYU guest lecture (Lecture 2: Run the Agent on Your Own GPU) covering GPU memory and KV cache basics, model and engine optimizations, full-stack serving from gateway to multi-GPU nodes, and a live self-hosted Agentic RAG demo.',
    description: `Follow-up to Lecture 1 (Agentic AI + RAG): opening the black box of the model calls inside an agentic workflow and serving the model on your own GPU.

Structured across four modules plus a live demo:
1. Basics of inference — where GPU memory and time go across weights, KV cache, and prefill vs. decode.
2. Model optimizations — shrinking KV memory with FP8 quantization and architecture choices without losing quality.
3. Engine optimizations — continuous batching, block tables, CUDA graph replay, and scheduling inside vLLM.
4. Full-stack inference — from AI gateway to multi-GPU NVLink/InfiniBand clusters, observability, and diagnosing production bottlenecks like thermal throttling.
5. Demo — running Lecture 1's Agentic RAG pipeline end to end on a self-hosted GPU.`,
    resources: [
      { label: 'Lecture slides & materials (Google Drive)', href: 'https://drive.google.com/drive/folders/1lL5gDhijI66AY4eyednIBZCNrNdao7Eh?usp=drive_link' },
      { label: 'LLM Inference at Scale — companion handbook', href: 'https://github.com/harshuljain13/llm-inference-at-scale' },
    ],
    hashtags: ['LLMInference', 'GPU', 'vLLM', 'KVCache', 'AgenticRAG', 'Teaching'],
  },
  {
    slug: 'nyu-agentic-ai-rag',
    venue: 'NYU',
    title: 'Agentic AI + RAG',
    date: '2026',
    kind: 'guest-lecture',
    location: 'New York',
    logo: '/logos/nyu.svg',
    brandBg: '#57068C',
    brandFg: 'light',
    tile: 'from-rose-500 to-pink-500',
    description: '',
    hashtags: ['AgenticAI', 'RAG', 'Teaching'],
  },
];

/** Talks that have a published recording — drives the Media section. */
export const recordedTalks = talks.filter(t => t.youtubeId);

export type Paper = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  status: 'published' | 'accepted' | 'preprint';
  summary: string;
  /** Google Scholar citation count */
  cites?: number;
  arxiv?: string;
  doi?: string;
  code?: string;
};

/**
 * PUBLIC WORK ONLY — mirrors the Google Scholar profile.
 * Papers under review or in prep are deliberately not listed;
 * do not add an entry until it has a public arXiv/DOI link.
 */
export const papers: Paper[] = [
  {
    title: 'Jinx: Explainable Duplicate Warnings for Pull Requests from Coding Agents',
    authors: 'H. Jain, S. Yergattikar, T. Sah, P. Khatri',
    venue: 'arXiv preprint arXiv:2612.07624',
    year: '2026',
    status: 'preprint',
    summary:
      'A CPU-only GitHub Action and CLI that strips agent PR boilerplate, combines text, code and link signals, and posts plain-language duplicate warnings. On 341 maintainer-labelled duplicates across 8 large repos, it ranks the true duplicate first 72% of the time and in the top five 92%, with fewer false alarms on agent PRs than existing bots (1.9% vs 4.5–5.5%).',
    arxiv: 'https://arxiv.org/abs/2612.07624',
  },
  {
    title: 'EnterpriseSim: A Transactional Gym and Benchmark for AI Agent Reliability',
    authors: 'D. Sah, T. Sah, H. Jain, T. Sah, S. Pradhan',
    venue: 'arXiv preprint arXiv:2612.01881',
    year: '2026',
    status: 'preprint',
    summary:
      'A PostgreSQL gym of 83 tasks where agents can finish the ticket and still corrupt the database — duplicate refunds, racing security patches, frozen accounts. A commit gate before the database blocks every observed single-agent unsafe write in under 10 ms p99.',
    arxiv: 'https://arxiv.org/abs/2612.01881',
  },
  {
    title:
      'Silent Blending in Cross-Paradigm Health Agents: Paradigm-Aware Retrieval for Disclosing Disagreement Across Allopathic, Ayurvedic and Fitness Knowledge',
    authors: 'H. Jain, P. Khatri, T. Sah, M. Abraar, S. Panat',
    venue: 'arXiv preprint arXiv:2612.01547',
    year: '2026',
    status: 'preprint',
    summary:
      'Health agents that retrieve from allopathic, Ayurvedic and fitness sources can merge disagreeing advice into one confident answer. Paradigm-aware retrieval over a 710-chunk provenance-tagged corpus lifts conflict F1 from 45.8 to 51.7 — reported honestly as not yet significant.',
    arxiv: 'https://arxiv.org/abs/2612.01547',
  },
  {
    title: 'Measure Then Revise: Budgeted Compute Routers From a Harness Self-Improvement Loop',
    authors: 'T. Sah, D. Sah, H. Jain, T. Sah, S. Pradhan',
    venue: 'arXiv preprint arXiv:2611.39968',
    year: '2026',
    status: 'preprint',
    summary:
      'Across 75 self-improvement loops and 445K τ-bench conversations, only compute routers generalize. Measure-then-revise repairs over-budget routers instead of discarding them: budget violations drop from 38/72 to 2/72 and held-out gains average 11.6 pp.',
    arxiv: 'https://arxiv.org/abs/2611.39968',
  },
  {
    title: 'Admission Control for LLM Inference Serving: A Systematic Review',
    authors: 'H. Jain, T. Sah, T. Sah, P. Khatri, D. Sah',
    venue: 'Preprints.org 2026111079',
    year: '2026',
    status: 'preprint',
    summary:
      'An adapted-PRISMA review of 55 admission and admission-adjacent works (2022–2026): why overload in LLM serving is governed at the ingress, not inside the engine.',
    doi: 'https://doi.org/10.20944/preprints202611.1079.v1',
  },
  {
    title:
      'Do We Need an LLM to Know Why Sources Conflict? Decision Models for Knowledge-Conflict Typing in RAG',
    authors: 'P. Khatri, H. Jain, M. Kapoor, T. Sah',
    venue: 'arXiv preprint arXiv:2610.36915',
    year: '2026',
    status: 'preprint',
    cites: 1,
    summary:
      'A retrieve-type-resolve spine for knowledge conflicts in RAG, with a learned typing head that matches or beats flat LLM deciders at a fraction of the cost.',
    arxiv: 'https://arxiv.org/abs/2610.36915',
  },
  {
    title: 'UndoBench: Separating Task Competence from Recovery Capability in Tool-Using AI Agents',
    authors: 'D. Sah, T. Sah, H. Jain, T. Sah',
    venue: 'arXiv preprint arXiv:2610.05622',
    year: '2026',
    status: 'preprint',
    cites: 7,
    summary:
      'A benchmark that isolates whether an agent can complete a task exactly once under transport faults — recovery capability measured separately from raw task competence.',
    arxiv: 'https://arxiv.org/abs/2610.05622',
  },
  {
    title: 'EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses',
    authors: 'T. Sah, D. Sah, H. Jain, T. Sah',
    venue: 'arXiv preprint arXiv:2608.28363',
    year: '2026',
    status: 'preprint',
    cites: 6,
    summary:
      'A recoverability layer for agents that mutate external state: pre-state witnesses, duplicate-retry suppression, and selective rollback that spares newer valid work.',
    arxiv: 'https://arxiv.org/abs/2608.28363',
  },
  {
    title: 'TanML: Automated Model Validation Toolkit for Tabular Machine Learning Models',
    authors: 'T. Sah, D. Sah, H. Jain, T. Sah, K. Jordan',
    venue: 'Journal of Open Source Software 11 (125), 11253',
    year: '2026',
    status: 'published',
    cites: 1,
    summary:
      'An open-source toolkit that automates validation of tabular ML models — diagnostics, robustness checks, and reporting in a single reproducible pass.',
    doi: 'https://doi.org/10.21105/joss.11253',
  },
  {
    title: 'Traffic Light Solution for UGV Using Digital Image Processing',
    authors: 'N. Bhattacharayya, A. K. Singh, S. Kapil, H. Jain, A. Jain',
    venue: 'International Journal of Soft Computing and Engineering (IJSCE) 4 (ICCIN-2K14)',
    year: '2014',
    status: 'published',
    cites: 6,
    summary:
      'Vision pipeline for traffic-light detection and classification on an unmanned ground vehicle, built on classical digital image processing.',
  },
];

export type Project = {
  name: string;
  tagline: string;
  link?: string;
  tag: string;
  /** gradient accent for the project card */
  accent: string;
  /** original generated cover art — see components/ProjectArt.astro */
  art: 'stream' | 'graph' | 'latency' | 'gate' | 'wave';
  /** real project banner/logo under /public/projects — overrides `art` */
  image?: string;
  /** child tools shown as links on the card */
  parts?: { name: string; href: string; note: string }[];
};

export const projects: Project[] = [
  {
    name: 'LLM Inference at Scale',
    tagline: 'Open, benchmark-driven handbook on production LLM serving — GPU memory, KV cache, attention, quantization, speculative decoding. 160+ GitHub stars in its first month.',
    link: 'https://github.com/harshuljain13/llm-inference-at-scale',
    tag: 'Handbook',
    accent: 'from-violet-500 to-fuchsia-500',
    art: 'stream',
    image: '/projects/llm-inference-at-scale.svg',
  },
  {
    name: 'AgentShip',
    tagline: 'Pluggable agent runtime on LangGraph + MCP. v0.0.4 on PyPI, running 20 agents in production.',
    link: 'https://github.com/Agent-Ship/agent-ship',
    tag: 'Framework',
    accent: 'from-sky-500 to-cyan-400',
    art: 'graph',
    image: '/projects/agentship.png',
  },
  {
    name: 'rd0 — review debt, to zero',
    tagline: 'Three CPU-only checks for coding-agent PRs that leave one comment before a human opens the diff. No LLM, no API key, MIT.',
    link: 'https://rd0.netlify.app/',
    tag: 'Agent tooling',
    accent: 'from-teal-400 to-green-500',
    art: 'gate',
    image: '/projects/rd0.svg',
    parts: [
      { name: 'Jinx', href: 'https://rd0-jinx.netlify.app/', note: 'duplicate PRs' },
      { name: 'Trellis', href: 'https://github.com/ReviewDebtZero/rd0-trellis', note: 'AGENTS.md rules' },
      { name: 'Fence', href: 'https://github.com/ReviewDebtZero/rd0-fence', note: 'out-of-scope changes' },
    ],
  },
  {
    name: 'AdmitPerf',
    tagline: 'Admission control benchmark harness for LLM serving. Policy sweep across TTFT/TPOT/goodput regimes.',
    link: 'https://github.com/harshuljain13/AdmitPerf',
    tag: 'Benchmark',
    accent: 'from-emerald-500 to-teal-400',
    art: 'latency',
    image: '/projects/admitperf.svg',
  },
  {
    name: 'Admission Control Policies Survey',
    tagline: 'Survey of 16 production and research admission policies. Companion to the systematic review on Preprints.org.',
    link: 'https://github.com/harshuljain13/AdmissionControlPolicies-Survey',
    tag: 'Survey',
    accent: 'from-amber-400 to-orange-500',
    art: 'gate',
  },
  {
    name: 'Murmur',
    tagline: 'On-device iOS transcription with Parakeet 0.6B. Zero telemetry by design.',
    link: 'https://github.com/harshuljain13/Murmur',
    tag: 'iOS',
    accent: 'from-rose-500 to-pink-500',
    art: 'wave',
  },
];

export const workAreas = [
  'ML & LLM Infrastructure',
  'Real-Time Feature Stores',
  'LLM Inference at Scale',
  'GenAI Semantic Search',
  'Agentic Systems & MCP',
  'Streaming & Fraud Detection',
];

/** Where the 300+ mentoring sessions actually happened. */
export const mentoring = [
  { name: 'Codementor', href: profile.links.codementor, logo: '/logos/codementor.svg' },
  { name: 'Topmate',    href: profile.links.topmate, logo: '/logos/topmate.png' },
];

export type ReviewRole = {
  /** URL slug — detail page lives at /reviewing/<slug> */
  slug: string;
  role: string;
  venue: string;
  /** Full name of the conference or workshop. */
  name: string;
  /** Sponsoring body or parent conference. */
  organizer: string;
  /** Venue category label for the detail sidebar. */
  kind: string;
  /** Edition dates and location. */
  when: string;
  /** Location string for the detail sidebar. */
  location: string;
  /** Review process / platform. */
  reviewFormat: string;
  /** Short summary shown on the homepage card. */
  note: string;
  /** Official conference or workshop website. */
  href: string;
  /** Optional OpenReview group URL for the venue. */
  openreviewUrl?: string;
  /** Optional Sessionize event / CfP URL for the venue. */
  sessionizeUrl?: string;
  /** Overview of the conference or workshop. */
  about: string;
  /** Significance, selectivity, and community impact of the venue. */
  impact: string;
  /** Concrete reviewing scope and responsibilities. */
  responsibilities: string[];
  /** Technical themes covered by the venue. */
  topics: string[];
};

/** Program-committee and reviewing service. */
export const reviewing: ReviewRole[] = [
  {
    slug: 'neurips-2026-ethics-reviewer',
    role: 'Ethics Reviewer',
    venue: 'NeurIPS 2026',
    name: '40th Conference on Neural Information Processing Systems',
    organizer: 'NeurIPS Foundation',
    kind: 'Flagship ML Conference',
    when: 'Dec 6–13, 2026 · Sydney, with Atlanta & Paris satellites',
    location: 'Sydney (Main) · Atlanta & Paris (Satellites)',
    reviewFormat: 'Second-round ethics review · OpenReview',
    note: 'Second-round reviews of papers flagged for ethical risk, assessed against the NeurIPS Code of Ethics.',
    href: 'https://neurips.cc/Conferences/2026',
    about:
      'Founded in 1987, NeurIPS is the flagship annual interdisciplinary conference in artificial intelligence and machine learning. Its 40th edition convenes researchers and practitioners across a main venue in Sydney alongside satellite hubs in Atlanta and Paris, spanning main-track papers, datasets and benchmarks, position papers, tutorials, and topical workshops.',
    impact:
      'NeurIPS sets research norms and publication standards for the global ML community. Dedicated ethics review serves as a final safeguard on papers flagged during technical review, ensuring high-visibility work discloses societal risks, dual-use concerns, privacy or consent issues, and mitigation boundaries before publication.',
    responsibilities: [
      'Conduct second-round ethics evaluations of manuscripts flagged by technical reviewers or area chairs.',
      'Assess submissions against the NeurIPS Code of Ethics across data provenance, human subjects, safety, and downstream misuse.',
      'Recommend concrete mitigations, ethics statements, or conditional revisions to program and ethics chairs.',
    ],
    topics: ['AI Ethics', 'Dual-Use Risk', 'Data Provenance', 'Safety & Harm Mitigation', 'Responsible ML'],
  },
  {
    slug: 'icml-2026-scale-workshop',
    role: 'Reviewer',
    venue: 'ICML 2026 · SCALE Workshop',
    name: 'Scalable Learning and Optimization for Efficient Multimodal AI Agents',
    organizer: 'ICML 2026',
    kind: 'ICML Workshop',
    when: 'Jul 10, 2026 · COEX, Seoul',
    location: 'COEX Convention Center, Seoul, South Korea',
    reviewFormat: 'Peer review · Workshop track',
    note: 'Agentic memory, efficient agent systems on heterogeneous hardware, test-time scaling, and agent benchmarks.',
    href: 'https://scale-icml-2026.github.io/',
    about:
      'Held at ICML 2026 in Seoul, the SCALE Workshop focuses on making multimodal AI agents practical and reliable at scale. It brings together researchers working on algorithmic reasoning, memory-driven context management, test-time training and scaling, and deployment across heterogeneous AI hardware from AI PCs and robotics to autonomous software and web agents.',
    impact:
      'As agentic workflows move into high-stakes computing platforms, performance and cost are increasingly governed by memory, context orchestration, and hardware efficiency rather than base model size alone. SCALE bridges ML algorithms and systems optimization at one of the premier international ML venues.',
    responsibilities: [
      'Review submissions on multimodal agentic memory, context understanding, and long-horizon planning.',
      'Evaluate systems and efficiency claims across compute- and memory-constrained heterogeneous hardware.',
      'Provide constructive technical feedback on experimental rigor, ablations, and reproducibility.',
    ],
    topics: ['Agentic Memory', 'Efficient AI Systems', 'Test-Time Scaling', 'Multimodal Agents', 'Heterogeneous Hardware'],
  },
  {
    slug: 'acm-trust-2027',
    role: 'Reviewer',
    venue: 'ACM TRUST 2027',
    name: 'ACM Conference on Trustworthy and Responsible AI and Computing Systems',
    organizer: 'ACM EIGTRUST',
    kind: 'ACM Conference',
    when: 'Mar 7–9, 2027 · Washington, DC (hybrid)',
    location: 'Washington, DC · Hybrid (In-Person & Virtual)',
    reviewFormat: 'Double-blind peer review · Microsoft CMT',
    note: 'Double-blind review of research on secure, resilient, and responsible AI systems.',
    href: 'https://eigtrust.acm.org/trust2027/',
    about:
      'ACM TRUST 2027 convenes researchers, practitioners, system builders, educators, and policymakers to advance secure, resilient, explainable, fair, and responsible AI and computing systems. Its technical program spans six flagship symposia, thirty Emerging Area tracks, tutorials, workshops, and an Education Symposium.',
    impact:
      'AI systems increasingly govern consequential decisions in healthcare, cybersecurity, public services, and critical infrastructure. TRUST provides a focused ACM venue dedicated to methods, benchmarks, verifiable systems, and governance frameworks that make deployed AI auditable and dependable.',
    responsibilities: [
      'Perform double-blind technical reviews for research papers on trustworthy and responsible AI systems.',
      'Evaluate security, resilience, explainability, fairness, and empirical validation in deployment-relevant settings.',
      'Help maintain technical rigor and real-world relevance across submissions.',
    ],
    topics: ['Trustworthy AI', 'System Security & Resilience', 'Explainability', 'Fairness & Auditing', 'AI Governance'],
  },
  {
    slug: 'thewebconf-2027-hcrs-workshop',
    role: 'Reviewer',
    venue: 'TheWebConf 2027 · HCRS Workshop',
    name: '3rd Workshop on Human-Centered Recommender Systems',
    organizer: 'ACM The Web Conference 2027',
    kind: 'WebConf Workshop',
    when: 'May 10–11, 2027 · Dublin, Ireland',
    location: 'Dublin, Ireland',
    reviewFormat: 'Single-blind peer review · OpenReview',
    note: 'Agency, alignment, and long-term human value in agent-mediated recommender systems.',
    href: 'https://hcrs2027.github.io/',
    openreviewUrl: 'https://openreview.net/group?id=ACM.org%2FTheWebConf%2F2027%2FWorkshop%2FHCRS',
    about:
      'Accepted as an in-person workshop at ACM The Web Conference 2027 (WWW) in Dublin, the 3rd Workshop on Human-Centered Recommender Systems (HCRS) provides an interdisciplinary forum across recommender systems, HCI, information retrieval, AI safety, and social computing. It centers on keeping agent-mediated recommendation accountable to users, creators, and communities.',
    impact:
      'Recommender systems shape what billions of people discover and choose online, and generative agents are turning recommendation into an ongoing multi-step relationship across memory, tools, and platforms. HCRS publishes accepted original papers in The Web Conference Companion Proceedings in the ACM Digital Library, advancing evaluation and governance around human agency and alignment.',
    responsibilities: [
      'Review original research, empirical, position, and demo submissions on human-centered and agent-mediated recommendation.',
      'Assess user agency, preference control, alignment with human intentions, and long-term evaluation methodologies.',
      'Deliver actionable feedback via OpenReview to guide selection for the ACM Companion Proceedings.',
    ],
    topics: ['Recommender Systems', 'Human Agency', 'Alignment', 'Information Retrieval', 'Responsible AI'],
  },
  {
    slug: 'containerdays-ai-context-new-york-2027',
    role: 'Artifact Evaluator',
    venue: 'ContainerDays & AI Context NY 2027',
    name: 'ContainerDays & AI Context New York — Cloud-Native & Agentic AI',
    organizer: 'ContainerDays & AI Context Series',
    kind: 'Cloud-Native & Agentic AI Conference',
    when: 'Mar 16, 2027 · New York, NY',
    location: 'New York, NY, United States',
    reviewFormat: 'Artifact evaluation & session review · Sessionize',
    note: 'Evaluating practitioner artifacts, technical talks, and production AI/cloud-native proposals on Sessionize.',
    href: 'https://www.containerdays.co/e/ai-context-new-york',
    sessionizeUrl: 'https://sessionize.com/ai-context-ny-co/',
    about:
      'Co-locating ContainerDays New York and AI Context New York under one roof on March 16, 2027, the event brings together cloud-native and platform engineers, protocol builders, SREs, and enterprise teams deploying agentic AI in production. Originating in London as MCPconference and paired with ContainerDays editions in Hamburg, London, and Singapore, the program focuses on practitioner-led talks, hands-on workshops, and real deployment stories without vendor pitches.',
    impact:
      'Production AI systems increasingly fail at the boundary between agent protocols and cloud-native infrastructure. By uniting Kubernetes, platform engineering, observability, and security with MCP, agent infrastructure, evaluation, and governance, ContainerDays & AI Context New York curates battle-tested architectures and operating models from teams running both layers at scale.',
    responsibilities: [
      'Evaluate submitted technical artifacts, architectures, and session proposals on Sessionize across cloud-native and agentic AI tracks.',
      'Assess practical engineering depth, reproducibility, technical trade-offs, and production lessons while filtering out sales pitches.',
      'Score proposals across core themes including pilot-to-production agents, MCP and context infrastructure, security/governance, and platform cost.',
    ],
    topics: ['Agentic AI', 'MCP & Context', 'Cloud-Native & Kubernetes', 'Platform Engineering', 'AI Evaluation & Governance'],
  },
];

export type Article = {
  title: string;
  url: string;
  /** ISO date (YYYY-MM-DD) or RFC 2822 date string for sorting and display */
  date: string;
  dek: string;
  /** Publication or platform name (e.g. 'OpenDataScience', 'Substack') */
  venue: string;
  /** Optional co-authors */
  coauthors?: string[];
  /** Cover image URL or path under /public */
  image?: string;
  /** Venue logo under /public/logos used when no cover image is set */
  logo?: string;
  /** Banner background colour when rendering `logo` */
  brandBg?: string;
  /** Whether `brandBg` is dark ('light' logo) or light ('dark' logo) */
  brandFg?: 'light' | 'dark';
};

/**
 * Curated articles published on external venues.
 * Merged with build-time Substack RSS posts in the Articles section, newest first.
 */
export const articles: Article[] = [
  {
    title: 'The LLM Serving Failure Modes Your Engine Metrics Cannot See',
    url: 'https://opendatascience.com/llm-serving-failure-modes-engine-metrics/',
    date: '2026-09-11',
    dek: 'How well-behaved autoscalers and prefix-cache-aware routers can starve cold pods in a failure loop, and why production LLM serving failures hide between layers.',
    venue: 'OpenDataScience',
    coauthors: ['Tanmay Sah'],
    logo: '/logos/odsc.png',
    brandBg: '#0E1B2A',
    brandFg: 'light',
  },
];

export type Highlight = {
  value: string;
  label: string;
};

export const highlights: Highlight[] = [
  { value: String(talks.length), label: 'Talks & guest lectures' },
  { value: String(papers.length), label: 'Papers & pre-prints' },
  { value: '5+', label: 'Hackathons judged' },
  { value: '10+', label: 'Manuscripts & papers reviewed' },
  { value: '300+', label: 'Professionals mentored' },
];
