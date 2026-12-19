/* harness-map.js — single source of truth for html/harness-engineering.html
   Layer -> diagram panels -> principles -> patterns -> lab examples -> bench rows -> frameworks.
   The page only renders this file; to change a mapping, change it here.

   Status vocabulary
     lab example : code   = runnable code in the folder
                   shared = folder is README-only, the mechanism lives in harness-lab/_shared
                   readme = README only, nothing runnable (design stub)
     diagram panel: built   = a runnable lab example demonstrates the panel's core mechanism
                    partial = design/README, shared module or adjacent code only
                    gap     = nothing yet
     Panel status is my own assessment (Dec 2026) from the lab folder layout, READMEs and a grep
     of the code. It is not a line-by-line audit.
   Paper figures are from Barbaste et al., arXiv 2609.00006 (reported, not independently checked). */

window.HE = (function () {

  var LAB = 'https://github.com/inbravo/harness-lab/tree/main/';
  var BENCH = 'https://github.com/inbravo/agent-bench/tree/main/';

  /* ---- harness-lab: 29 examples ---------------------------------------------------- */
  var lab = {
    's1-decomposition':   { dir: '[s1]-[decomposition]-[hand-built]-[ollama]',        st: 'code',   what: 'Split a P1 alert into sub-questions' },
    's1-dynamic-agent':   { dir: '[s1]-[dynamic-agent]-[langgraph]-[ollama]',         st: 'code',   what: 'LLM chooses the next step (LangGraph)' },
    's1-fixed-pipeline':  { dir: '[s1]-[fixed-pipeline]-[hand-built]-[ollama]',       st: 'code',   what: 'Fixed classify → gather → runbook pipeline with BudgetEnforcer' },
    's2-react-loop':      { dir: '[s2]-[react-loop]-[hand-built]-[ollama]',           st: 'code',   what: 'Hand-built ReAct loop' },
    's2-failure-modes':   { dir: '[s2]-[failure-modes]-[hand-built]-[ollama]',        st: 'code',   what: 'Five injected loop failures, each with a first fix' },
    's2-loop-tracing':    { dir: '[s2]-[loop-tracing]-[hand-built]-[ollama]',         st: 'code',   what: 'JSONL trace plus call-tree viewer' },
    's2-content-taint':   { dir: '[s2]-[content-taint]-[hand-built]-[ollama]',        st: 'code',   what: 'Prompt injection in a tool result; taint markers' },
    's3-tool-design':     { dir: '[s3]-[tool-design]-[hand-built]-[ollama]',          st: 'code',   what: 'Tool schema design' },
    's3-deferred-tools':  { dir: '[s3]-[deferred-tools]-[hand-built]-[ollama]',       st: 'code',   what: 'list_tools meta-tool; schemas injected on demand' },
    's3-skills':          { dir: '[s3]-[skills-pattern]-[hand-built]-[ollama]',       st: 'code',   what: 'SKILL.md-style capability bundles' },
    's3-mcp-fastmcp':     { dir: '[s3]-[mcp-server]-[fastmcp]-[ollama]',              st: 'code',   what: 'MCP server, decorator style (FastMCP)' },
    's3-mcp-python':      { dir: '[s3]-[mcp-server]-[mcp-python]-[ollama]',           st: 'code',   what: 'MCP server, manual schema' },
    's3-mcp-client':      { dir: '[s3]-[mcp-client]-[langgraph]-[ollama]',            st: 'code',   what: 'MCP client over stdio (LangGraph)' },
    's4-scratchpad':      { dir: '[s4]-[scratchpad]-[hand-built]-[ollama]',           st: 'code',   what: 'Working memory inside a run' },
    's4-compaction':      { dir: '[s4]-[compaction]-[hand-built]-[ollama]',           st: 'code',   what: 'Summarise history at a token threshold' },
    's4-episodic':        { dir: '[s4]-[episodic-memory]-[sqlite]-[ollama]',          st: 'code',   what: 'Solved incidents in SQLite; top-3 recalled' },
    's4-semantic':        { dir: '[s4]-[semantic-memory]-[chromadb]-[ollama]',        st: 'code',   what: 'Vector retrieval over runbooks (ChromaDB)' },
    's5-orchestrator':    { dir: '[s5]-[orchestrator-worker]-[langgraph]-[ollama]',   st: 'readme', what: 'Orchestrator fans out to three workers (design only)' },
    's5-parallel':        { dir: '[s5]-[parallel-workers]-[crewai]-[ollama]',         st: 'readme', what: 'Role-based parallel workers (design only)' },
    's5-briefs':          { dir: '[s5]-[worker-briefs]-[hand-built]-[ollama]',        st: 'readme', what: 'Worker brief: objective, output format, tools, scope (design only)' },
    's6-answer-grader':   { dir: '[s6]-[answer-grader]-[llm-judge]-[ollama]',         st: 'readme', what: 'LLM judge on the final answer (design only)' },
    's6-tool-grader':     { dir: '[s6]-[tool-grader]-[code]-[ollama]',                st: 'readme', what: 'Code grader on tool calls (design only)' },
    's6-outer-verify':    { dir: '[s6]-[outer-verify]-[hand-built]-[ollama]',         st: 'code',   what: 'Verifier LLM outside the loop; retry on fail' },
    's6-replay':          { dir: '[s6]-[replay-suite]-[custom]-[ollama]',             st: 'readme', what: '30-incident replay set (design only)' },
    's7-approval':        { dir: '[s7]-[approval-gate]-[hand-built]-[ollama]',        st: 'readme', what: 'Pause before write tools (design only)' },
    's7-budget':          { dir: '[s7]-[budget-enforcer]-[hand-built]-[ollama]',      st: 'shared', what: 'Step, time and cost caps (_shared/context/budget.py)' },
    's7-eval-gate':       { dir: '[s7]-[eval-gate]-[ci]-[ollama]',                    st: 'readme', what: 'CI gate on eval score (design only)' },
    's7-policy':          { dir: '[s7]-[policy-as-code]-[hand-built]-[ollama]',       st: 'code',   what: 'policy.yaml evaluated before every tool call' },
    's7-tracing':         { dir: '[s7]-[tracing]-[jsonl]-[ollama]',                   st: 'shared', what: 'Nested spans (tracer in _shared/observability)' }
  };
  Object.keys(lab).forEach(function (k) {
    var l = lab[k]; l.key = k; l.url = LAB + l.dir;
    var m = l.dir.match(/^\[(s\d)\]-\[([^\]]+)\]-\[([^\]]+)\]/);
    l.short = m[1] + ' · ' + m[2] + (m[3] !== 'hand-built' && m[3] !== 'custom' && m[3] !== 'code' && m[3] !== 'ci' && m[3] !== 'jsonl' ? ' (' + m[3] + ')' : '');
  });

  /* ---- agent-bench: runs that exist ------------------------------------------------ */
  var bench = {
    'tool-use':  { label: 'Tool Use × LangGraph, CrewAI, AG2', dir: 'reasoning', done: true },
    'react':     { label: 'ReAct × LangGraph, CrewAI, AG2',    dir: 'reasoning', done: true },
    'fw-swap':   { label: 'Framework Swap × CrewAI',           dir: 'topology', done: true },
    'cpcd':      { label: 'CPCD (multi-framework)',            dir: 'decision-econ', done: true },
    'prompt-opt':{ label: 'Prompt Optimisation × DSPy',        dir: 'self-improvement', done: true },
    'swarm':     { label: 'Research swarm (Ollama harness)',   dir: 'self-improvement', done: true }
  };

  /* ---- 20 principles --------------------------------------------------------------- */
  var principles = [
    { n: 1,  name: 'Keep always-on context small; load the rest on demand', tier: 'F', fam: 'Context',       ev: 'Practice' },
    { n: 2,  name: 'Give the agent a map, not a manual',                    tier: 'F', fam: 'Context',       ev: 'Reported' },
    { n: 3,  name: 'Evolve context by small structured updates, never a full rewrite', tier: 'X', fam: 'Context', ev: 'Tested' },
    { n: 4,  name: 'Gate memory writes and keep raw records beside summaries', tier: 'P', fam: 'Context',    ev: 'Inference' },
    { n: 5,  name: 'Keep the prompt prefix stable and append-only',         tier: 'P', fam: 'Context',       ev: 'Reported' },
    { n: 6,  name: 'Encode business meaning explicitly',                    tier: 'P', fam: 'Context',       ev: 'Tested' },
    { n: 7,  name: 'Design the interface for the agent',                    tier: 'F', fam: 'Interface',     ev: 'Tested' },
    { n: 8,  name: 'Put guardrails at the point of action; make errors carry the fix', tier: 'F', fam: 'Interface', ev: 'Tested' },
    { n: 9,  name: 'Give each model the formats it was trained on',         tier: 'X', fam: 'Interface',     ev: 'Reported' },
    { n: 10, name: 'Use code for computation and the model for ambiguity',  tier: 'F', fam: 'Interface',     ev: 'Reported' },
    { n: 11, name: 'Start simple; go multi-agent only on proof',            tier: 'F', fam: 'Orchestration', ev: 'Reported' },
    { n: 12, name: "Bound each agent's scope, share full context, keep writes single-threaded", tier: 'P', fam: 'Orchestration', ev: 'Practice' },
    { n: 13, name: 'Specify roles and stopping conditions explicitly',      tier: 'F', fam: 'Orchestration', ev: 'Tested' },
    { n: 14, name: 'Verify with objective checks, using a judge that exercises the work', tier: 'F', fam: 'Orchestration', ev: 'Reported' },
    { n: 15, name: 'Measure every harness change, offline and online',      tier: 'F', fam: 'Operating loop', ev: 'Reported' },
    { n: 16, name: 'Mine production failures; treat unknown errors as harness bugs', tier: 'P', fam: 'Operating loop', ev: 'Reported' },
    { n: 17, name: 'Make the environment legible so the agent can verify itself', tier: 'P', fam: 'Operating loop', ev: 'Reported' },
    { n: 18, name: 'Garbage-collect drift continuously',                    tier: 'X', fam: 'Operating loop', ev: 'Reported' },
    { n: 19, name: 'Re-test every harness component as models improve; version behaviour', tier: 'X', fam: 'Operating loop', ev: 'Reported' },
    { n: 20, name: 'Bound and gate: budgets, least privilege, approvals, untrusted tool output', tier: 'F', fam: 'Operating loop', ev: 'Practice' }
  ];

  /* Candidates. Not counted in the 20. */
  var candidates = [
    { name: 'Make policy data, with a floor that bypass modes cannot lower', src: 'paper', layers: ['L8', 'L7'],
      note: 'Reported by the paper: Hermes keeps 12 hardline patterns that stay blocked in every mode.' },
    { name: 'Tier safety by deployment context', src: 'paper', layers: ['L8'],
      note: 'Reported by the paper (recommendations 9 to 11). Local CLI, hosted and multi-tenant need different floors.' },
    { name: 'Hand off by contract and reference, not by transcript', src: 'diagrams', layers: ['L3', 'L4'],
      note: 'Inference from sheets 3 and 4. Not in the 20 and not observed in the 11 harnesses.' },
    { name: 'Agents propose; only the orchestrator commits shared state', src: 'diagrams', layers: ['L5', 'L6'],
      note: 'Inference from sheet 5, panel D. Related to principle 12.' },
    { name: 'Make every side effect idempotent; checkpoint before each one', src: 'diagrams', layers: ['L7'],
      note: 'Inference from sheet 7, panels C and E.' }
  ];

  /* secondary layers for a principle (drawn as a dashed "also here" outline) */
  var secondary = { 1: ['L1'], 2: ['L1'], 4: ['L8'], 5: ['L1', 'F1'], 6: ['L1'], 7: ['F2'], 8: ['L1'], 9: ['F1'],
                    11: ['L1', 'L3'], 12: ['L3', 'L5'], 13: ['L3'], 14: ['L3'], 16: ['L7'], 17: ['L1'], 20: ['L2', 'L3', 'L8'] };

  /* ---- 29 production patterns, paper tables 11 and 12 ------------------------------ */
  /* n = how many of the 11 systems the paper lists; ap = already on agent-patterns.html   */
  var paperPatterns = [
    { name: 'Event Sourcing',            layer: 'L5', used: 'OpenHands, Pi, OpenCode', n: '3',  ap: true,  lab: 's7-tracing',        labNote: 'README only' },
    { name: 'Policy-as-Code',            layer: 'L8', used: 'Codex, Claude Code, Gemini CLI, Hermes, OpenCode, Pi', n: '6', ap: true, lab: 's7-policy' },
    { name: 'Recursive Composition',     layer: 'L2', used: 'Claude Code, Codex, OpenHands, OpenClaw (config-gated in Hermes, opt-in in OpenCode)', n: '4+2', ap: false, lab: null },
    { name: 'Polymorphic Edits',         layer: 'F1', used: 'Aider, OpenCode', n: '2', ap: true, lab: null },
    { name: 'Deferred Loading',          layer: 'F2', used: 'Claude Code, Codex, Hermes, plus 8 skills implementations', n: '3+8', ap: true, lab: 's3-deferred-tools' },
    { name: 'Template Method',           layer: 'L1', used: 'Aider, OpenHands', n: '2', ap: true, lab: null },
    { name: 'Protocol Interfaces',       layer: 'F2', used: 'Mini-SWE-Agent, Pi', n: '2', ap: false, lab: null },
    { name: 'LLM Summarisation',         layer: 'L5', used: '9 systems (all but Mini-SWE-Agent; Aider partial)', n: '9', ap: true, lab: 's4-compaction' },
    { name: 'Stuck Detection',           layer: 'L7', used: 'OpenHands, Gemini CLI, Hermes, OpenCode, Mini-SWE-Agent', n: '5', ap: true, lab: 's2-failure-modes', labNote: 'repeat and runaway-loop guards only' },
    { name: 'Reflection Loop',           layer: 'L8', used: 'Aider (cousins: Gemini CLI, OpenCode)', n: '1+2', ap: true, lab: null, overlap: 'agent-bench: Reflection' },
    { name: 'Prompt Caching',            layer: 'F1', used: 'Claude Code, Codex, OpenHands, Hermes, Pi, OpenCode', n: '6', ap: false, lab: null },
    { name: 'Context Forking',           layer: 'L2', used: 'Claude Code, Codex, Hermes', n: '3', ap: true, lab: null },
    { name: 'Middleware Pipeline',       layer: 'L8', used: 'Mistral Vibe', n: '1', ap: true, lab: 's7-policy', labNote: 'intercepts every tool call, but is not a general pipeline' },
    { name: 'JIT Repo Context',          layer: 'L5', used: 'Claude Code, Codex, Gemini CLI, Mistral Vibe, Hermes, Pi, OpenCode, OpenHands', n: '8', ap: true, lab: null },
    { name: 'Skills (capability bundles)', layer: 'F2', used: '9 systems (all but Aider, Mini-SWE-Agent)', n: '9', ap: true, lab: 's3-skills' },
    { name: 'Conditional Activation',    layer: 'F2', used: 'Claude Code, OpenHands, OpenClaw', n: '3', ap: true, lab: null },
    { name: 'Turn-Level Checkpoint',     layer: 'L7', used: 'Mistral Vibe, OpenCode, Hermes; Pi (conversation only)', n: '3+1', ap: true, lab: null },
    { name: 'Agent-Maintained Memory',   layer: 'L5', used: 'Codex; human-gated variant in Gemini CLI', n: '1+1', ap: true, lab: 's4-episodic', labNote: 'adjacent: written after each run, not by a background agent' },
    { name: 'Outer Verification Loop',   layer: 'L8', used: 'OpenHands, Hermes', n: '2', ap: true, lab: 's6-outer-verify', overlap: 'agent-bench: LLM-as-Judge' },
    { name: 'Self-Improving Skill Loop', layer: 'L8', used: 'Hermes (partial: Gemini CLI)', n: '1+1', ap: false, lab: null },
    { name: 'Lineage Compaction',        layer: 'L5', used: 'Hermes', n: '1', ap: true, lab: null },
    { name: 'Session-Tree Version Control', layer: 'L5', used: 'Pi, OpenHands', n: '2', ap: false, lab: null },
    { name: 'Minimal-Core / Extension-Host', layer: 'F2', used: 'Pi', n: '1', ap: true, lab: null },
    { name: 'Client/Server Harness',     layer: 'L1', used: 'OpenCode, OpenHands', n: '2', ap: false, lab: null },
    { name: 'Model-Family Prompt Matrix', layer: 'F1', used: 'Codex, OpenCode, Hermes', n: '3', ap: false, lab: null },
    { name: 'Cache-Dialect Fanout',      layer: 'F1', used: 'OpenCode', n: '1', ap: true, lab: null },
    { name: 'Syntax-Aware Command Permissioning', layer: 'L8', used: 'OpenCode, Mistral Vibe, Hermes', n: '3', ap: true, lab: null },
    { name: 'Untrusted-Content Delimiting', layer: 'L8', used: 'Hermes, OpenHands', n: '2', ap: true, lab: 's2-content-taint' },
    { name: 'Harness Mimicry',           layer: 'F1', used: 'Pi', n: '1', ap: true, lab: null }
  ];


  /* principles each pattern serves: my mapping, not stated by the sources */
  var pp = {
    'Event Sourcing': [15, 16], 'Policy-as-Code': [8, 20], 'Recursive Composition': [11, 12], 'Polymorphic Edits': [9],
    'Deferred Loading': [1], 'Template Method': [], 'Protocol Interfaces': [7], 'LLM Summarisation': [1],
    'Stuck Detection': [8, 20], 'Reflection Loop': [14], 'Prompt Caching': [5], 'Context Forking': [12],
    'Middleware Pipeline': [8, 20], 'JIT Repo Context': [1, 2], 'Skills (capability bundles)': [1, 2],
    'Conditional Activation': [1], 'Turn-Level Checkpoint': [8], 'Agent-Maintained Memory': [3, 4],
    'Outer Verification Loop': [14], 'Self-Improving Skill Loop': [19], 'Lineage Compaction': [4],
    'Session-Tree Version Control': [4], 'Minimal-Core / Extension-Host': [7], 'Client/Server Harness': [],
    'Model-Family Prompt Matrix': [9], 'Cache-Dialect Fanout': [5], 'Syntax-Aware Command Permissioning': [8, 20],
    'Untrusted-Content Delimiting': [20], 'Harness Mimicry': [],
    'Tool Use': [7], 'ReAct': [7], 'Framework Swap': [11], 'Role-Based Crew': [13], 'Cost-Tier Routing': [10],
    'Backend Swap': [9], 'MCP Tools': [7], 'Plan-and-Execute': [11], 'Orchestrator-Worker': [12, 13],
    'RAG-as-Tool': [6], 'Memory': [4], 'GraphRAG': [6], 'Parallel Fan-out': [12], 'HITL': [20],
    'Dry-Run (Approval Gate)': [20], 'Model Fallback Chain': [20], 'Decision Budget': [20], 'Reflection': [14],
    'CoVe': [14], 'LLM-as-Judge': [14], 'Trace-and-Score': [15], 'CPCD': [15], 'Pareto': [15],
    'Degradation Curve': [15], 'Guardrails': [8, 20], 'Adversarial Stress': [16, 20], 'Prompt Optimisation': [15],
    'Self-Critique': [14], 'Recursive Harness': [19], 'Framework Compare': [15]
  };

  /* ---- the 33 lettered diagram panels ---------------------------------------------- */
  /* box = [x0, y0, x1, y1] in a 1200 x 675 frame                                        */
  var sheets = [
    { n: 1, layer: 'L1', file: 'multi-agent-system-high-level-architecture.jpg', title: 'Multi-Agent System: High-Level Architecture',
      sub: 'One orchestrator, five logical agent roles, shared infrastructure.',
      note: 'Multiple agents do not require separate models or databases. Agents are logical execution units sharing infrastructure with isolated roles and permissions.',
      panels: [
        { l: 'A', t: 'Entry layer', box: [20, 108, 235, 455], s: 'gap',
          w: 'API gateway: authn/authz, schema and quota checks, creates the workflow and task. Actor, tenant and workflow context propagate to every tool call.',
          c: 'Nothing in harness-lab models a gateway, tenants or identity propagation.', lab: [] },
        { l: 'B', t: 'Orchestration layer', box: [237, 108, 548, 445], s: 'partial',
          w: 'Planner builds the DAG, router and scheduler pick who and when, a dependency tracker unlocks tasks, an aggregator validates results or replans.',
          c: 'Planning exists (decomposition, fixed vs dynamic). The router, scheduler and aggregator do not.', lab: ['s1-decomposition', 's1-fixed-pipeline', 's1-dynamic-agent'] },
        { l: 'C', t: 'Specialised agents', box: [582, 108, 845, 445], s: 'partial',
          w: 'Five logical roles (research, browser, analysis, report, review), each with its own tools. External web content is untrusted input.',
          c: 'One agent with several tools. Role crews exist only in agent-bench (CrewAI).', lab: ['s3-tool-design'] },
        { l: 'D', t: 'Anatomy of an agent', box: [878, 108, 1180, 445], s: 'built',
          w: 'Role and instructions, model config, scoped tool permissions, context builder, local execution state.',
          c: 'The ReAct loop, tool schemas, scratchpad and context pruning cover this panel for a single agent.', lab: ['s2-react-loop', 's3-tool-design', 's4-scratchpad'] },
        { l: 'E', t: 'Shared infrastructure', box: [18, 458, 780, 615], s: 'partial',
          w: 'Agent and tool registry, memory service, shared task state with checkpoints, queue and event bus, observability.',
          c: 'Memory stores and a tracer exist. No task-state store, checkpoints or queue.', lab: ['s4-episodic', 's4-semantic', 's7-tracing'] },
        { l: 'F', t: 'Model and tool layer', box: [800, 460, 1180, 615], s: 'partial',
          w: 'LLM router and providers with fallback; internal and external tools, including untrusted web and a code sandbox.',
          c: 'One Ollama client and MCP servers. No router, no fallback, no sandbox.', lab: ['s3-mcp-fastmcp', 's3-mcp-python'] }
      ] },
    { n: 2, layer: 'L2', file: 'orchestration-planning-routing-control.jpg', title: 'Orchestration: Planning, Routing and Control',
      sub: 'How the orchestrator turns a parent task into a DAG and keeps execution within bounds.',
      note: 'Hybrid in production: code owns the DAG boundaries, budgets, approval gates and state transitions; the LLM decides only inside bounded steps.',
      panels: [
        { l: 'A', t: 'Three orchestration patterns', box: [20, 108, 600, 325], s: 'built',
          w: 'Deterministic DAG, LLM-driven planner, or hybrid where code owns the bounds and the LLM decides inside them.',
          c: 'Fixed pipeline vs dynamic agent vs decomposition is the same comparison on one incident scenario.', lab: ['s1-fixed-pipeline', 's1-dynamic-agent', 's1-decomposition'] },
        { l: 'B', t: 'Five distinct responsibilities', box: [612, 108, 1170, 340], s: 'partial',
          w: 'Planning, scheduling, delegation, execution, evaluation. The orchestrator owns all but execution.',
          c: 'Planning (s1) and evaluation (s6 outer-verify) exist. Scheduling and delegation do not.', lab: ['s1-decomposition', 's6-outer-verify'] },
        { l: 'C', t: 'Control loop', box: [20, 345, 1170, 565], s: 'partial',
          w: 'Intent and constraints, capability lookup, decompose to DAG, schedule with a budget, track progress, evaluate or replan (bounded).',
          c: 'Budget caps are in place. There is no replan loop.', lab: ['s1-fixed-pipeline', 's7-budget'] }
      ] },
    { n: 3, layer: 'L3', file: 'agent-delegation-execution-lifecycle.jpg', title: 'Agent Delegation and Execution Lifecycle',
      sub: 'One delegated task end to end: contract in, state machine, validated envelope out.',
      note: 'Prevent lossy handoffs (telephone game): pass explicit schemas and artifact references, never dump the full conversation history or grant unrestricted tools by default.',
      panels: [
        { l: 'A', t: 'Task contract (input)', box: [20, 108, 305, 455], s: 'partial',
          w: 'Task id, objective, input refs, output schema, allowed tools, budget, deadline, retry policy. Never the full history or other tenants\u2019 data.',
          c: 'The worker brief template covers objective, output format, tools and scope, but its folder is README-only.', lab: ['s5-briefs'] },
        { l: 'B', t: 'Execution state machine', box: [325, 108, 880, 440], s: 'gap',
          w: 'CREATED, QUEUED, ASSIGNED, RUNNING, WAITING_FOR_APPROVAL or TOOL, then COMPLETED, FAILED, TIMED_OUT, RETRY_PENDING, CANCELLED. Every transition checkpointed.',
          c: 'No task states exist in the lab.', lab: [] },
        { l: 'C', t: 'Result envelope (output)', box: [895, 108, 1180, 450], s: 'partial',
          w: 'Status, structured output ref, evidence refs, errors, usage and cost, tool calls. The orchestrator validates schema and evidence before the next task reads it.',
          c: 'The outer verifier checks completeness and groundedness of the final answer. There is no per-task envelope.', lab: ['s6-outer-verify'] },
        { l: 'D', t: 'Three different things', box: [20, 470, 1170, 590], s: 'partial',
          w: 'Progress events, raw tool results and validated agent results are three different objects. Only the last is consumed downstream.',
          c: 'Tool results are kept apart as untrusted data in content-taint. The other two are not modelled.', lab: ['s2-content-taint'] }
      ] },
    { n: 4, layer: 'L4', file: 'inter-agent-communication.jpg', title: 'Inter-Agent Communication and Coordination',
      sub: 'Four ways the agents coordinate. The message plumbing is optional and implementation-dependent.',
      note: 'A message broker is optional: simpler systems use in-process orchestrators or direct async calls.',
      panels: [
        { l: 'A', t: 'Four coordination patterns', box: [20, 108, 1175, 365], s: 'partial',
          w: 'Orchestrator-mediated (default), direct agent-to-agent behind a policy check, shared-state, event-driven.',
          c: 'Orchestrator-mediated appears in the s5 orchestrator-worker README. Nothing runs.', lab: ['s5-orchestrator'] },
        { l: 'B', t: 'Message infrastructure', box: [20, 375, 765, 595], s: 'gap',
          w: 'Envelope with msg_id, correlation_id, schema_version and payload_ref; broker, ack and dead-letter queue.',
          c: 'None.', lab: [] },
        { l: 'C', t: 'Practical guarantees', box: [775, 375, 1175, 595], s: 'gap',
          w: 'At-least-once delivery with dedupe, ordering only where needed, refs not blobs, expiry, hop limits.',
          c: 'None.', lab: [] }
      ] },
    { n: 5, layer: 'L5', file: 'shared-state-memory-context-management.jpg', title: 'Shared State, Memory and Context Management',
      sub: 'Three kinds of state with different owners and lifetimes. Model context is rebuilt from them on every call.',
      note: 'Shared state is the coordination source of truth; model context is a scoped, token-budgeted projection of it.',
      panels: [
        { l: 'A', t: 'Three state tiers', box: [20, 108, 400, 455], s: 'partial',
          w: 'Agent-local state, authoritative shared task state, persistent memory. Only tier 2 is the coordination source of truth.',
          c: 'Tiers 1 and 3 exist (scratchpad; SQLite and Chroma). Tier 2, shared task state, does not.', lab: ['s4-scratchpad', 's4-episodic', 's4-semantic'] },
        { l: 'B', t: 'Storage mapping', box: [408, 108, 760, 455], s: 'partial',
          w: 'Relational DB, cache, object store, vector or lexical index, event log: each mapped to a tier.',
          c: 'SQLite and ChromaDB are in. No cache, object store or event log.', lab: ['s4-episodic', 's4-semantic'] },
        { l: 'C', t: 'Context assembly', box: [790, 108, 1180, 420], s: 'partial',
          w: 'A context builder selects, ranks, dedupes and trims task contract, scoped state, approved refs, filtered memory and tool output to a token budget.',
          c: 'Compaction and a context pruner trim to a budget. There is no select-and-rank step.', lab: ['s4-compaction'] },
        { l: 'D', t: 'Concurrent writes', box: [20, 458, 1180, 600], s: 'gap',
          w: 'Task-scoped namespaces, optimistic locking by version, orchestrator-owned transitions.',
          c: 'No concurrent writers in the lab.', lab: [] }
      ] },
    { n: 6, layer: 'L6', file: 'parallel-execution-result-aggregation.jpg', title: 'Parallel Execution and Result Aggregation',
      sub: 'Three tasks run concurrently. The join barrier waits for the slowest branch.',
      note: 'Parallelism cuts wall-clock time only down to the slowest branch, and it multiplies token spend: measure both against a sequential baseline.',
      panels: [
        { l: 'A', t: 'Queue and worker pool', box: [20, 108, 270, 365], s: 'gap',
          w: 'Ready queue with a concurrency limit and per-tenant rate limits.',
          c: 'None.', lab: [] },
        { l: 'B', t: 'Fan-out, join, sequential', box: [270, 108, 1180, 400], s: 'partial',
          w: 'Timeline showing the straggler setting the barrier time; halving a fast branch saves nothing.',
          c: 'Designed in the s5 READMEs. No code runs.', lab: ['s5-orchestrator', 's5-parallel'] },
        { l: 'C', t: 'Join barrier and aggregation', box: [20, 418, 700, 590], s: 'gap',
          w: 'Dependency check, dedupe, evidence check, contradiction flag, then unlock. A partial set never unlocks.',
          c: 'None.', lab: [] },
        { l: 'D', t: 'Trade-offs to budget for', box: [725, 418, 1180, 610], s: 'partial',
          w: 'Cost amplification and a policy for a finished subtask in an unfinished workflow.',
          c: 'CPCD can measure the cost side. No fan-out run exists to measure.', lab: [] }
      ] },
    { n: 7, layer: 'L7', file: 'failure-recovery-human-in-the-loop.jpg', title: 'Failures, Recovery and Human-in-the-Loop',
      sub: 'What the workflow does when things break: bounded retries, guarded side effects, approvals enforced by the runtime.',
      note: 'An LLM-generated "approved" string is not authorization. The runtime must enforce approvals, permissions, and idempotency on side effects.',
      panels: [
        { l: 'A', t: 'Failure to action', box: [20, 108, 610, 350], s: 'partial',
          w: 'Eight failures, each with an action: timeout, provider error, tool failure, bad output, duplicate delivery, conflicting results, agent loop, worker crash.',
          c: 'Failure-modes covers loop-level failures (bad JSON, repeats, runaway, unknown tool). Provider errors, timeouts and crashes are not covered.', lab: ['s2-failure-modes'] },
        { l: 'B', t: 'Five different strategies', box: [20, 355, 610, 490], s: 'partial',
          w: 'Retry, reassign, fallback, compensate, cancel.',
          c: 'Retry-with-critique exists in outer-verify. No fallback, reassign or compensate.', lab: ['s6-outer-verify'] },
        { l: 'C', t: 'Retrying a task is not retrying a side effect', d: true, box: [612, 108, 1180, 255], s: 'gap',
          w: 'Re-running a task is safe because inputs are approved refs. Re-running a side effect needs the same idempotency key and a status check first.',
          c: 'None.', lab: [] },
        { l: 'D', t: 'Human approval gate', box: [612, 262, 1180, 478], s: 'partial',
          w: 'Risk gate, then an approval request with action, args hash, scope, approver, expiry and single use. The runtime runs exactly that call.',
          c: 'Designed in the approval-gate README (pause before write tools). No code runs.', lab: ['s7-approval'] },
        { l: 'E', t: 'Durable checkpoints and crash recovery', box: [20, 488, 610, 600], s: 'gap',
          w: 'Checkpoint written before each side effect; another instance resumes from the last one.',
          c: 'None.', lab: [] },
        { l: 'F', t: 'Cancellation propagation', d: true, box: [612, 488, 1180, 625], s: 'gap',
          w: 'Cancelling a workflow aborts running tasks, drops queued ones and revokes pending approvals. Finished side effects are compensated, not undone.',
          c: 'None.', lab: [] }
      ] },
    { n: 8, layer: 'L8', file: 'security-observability-evaluation.jpg', title: 'Security, Observability and Evaluation',
      sub: 'Running the workflow safely and measurably: trust boundaries, one correlated trace, evaluation signals.',
      note: 'More agents do not automatically improve results. Always benchmark coordination overhead, latency, quality, and cost against a simpler single-agent baseline.',
      panels: [
        { l: 'A', t: 'Security: untrusted content stays data', box: [20, 108, 1180, 325], s: 'built',
          w: 'Taint label and provenance travel with fetched content; tainted text cannot trigger tools or approvals. Least privilege, per-call authorisation, tenant isolation.',
          c: 'Content-taint shows an injection and the delimiter fix. Policy-as-code blocks calls before dispatch.', lab: ['s2-content-taint', 's7-policy'] },
        { l: 'B', t: 'Observability: one correlated trace', box: [20, 335, 1180, 505], s: 'built',
          w: 'One trace per workflow, a span per task, model call and tool call, with metrics and audit records.',
          c: 'JSONL tracing with a call-tree viewer works for one agent. Cross-agent correlation does not exist yet.', lab: ['s2-loop-tracing', 's7-tracing'] },
        { l: 'C', t: 'Evaluation', box: [20, 508, 1180, 618], s: 'built',
          w: 'Workflow outcome, delegation quality, reliability and efficiency, regression testing against a single-agent baseline.',
          c: 'A fixture runner scores 16 incidents with a rubric, and outer-verify judges answers. The replay suite and graders are README-only.', lab: ['s6-outer-verify', 's6-replay'] }
      ] }
  ];

  /* ---- the ten rows ---------------------------------------------------------------- */
  /* chain rows: p = principle n, pat = agent-bench or paper pattern, lab = key, bench = key, tag = gap|defer|'' */
  var layers = [
    { id: 'F1', kind: 'foundation', name: 'Model integration', sheet: null,
      line: 'Providers, per-model prompts and tool formats, caching, fallback.',
      primary: [], ref: null,
      ev: { lvl: 'obs', txt: 'Prompt caching in 6 of 11 harnesses; model-family prompt matrix in 3 (Codex, OpenCode, Hermes)' },
      patterns: [['Cost-Tier Routing', 0], ['Backend Swap', 0]],
      paper: ['Polymorphic Edits', 'Prompt Caching', 'Model-Family Prompt Matrix', 'Cache-Dialect Fanout', 'Harness Mimicry'],
      chain: [
        { p: 9, pat: 'Model-Family Prompt Matrix', lab: null, bench: null, tag: 'gap' },
        { p: 5, pat: 'Prompt Caching', lab: null, bench: null, tag: 'gap' },
        { p: 9, pat: 'Backend Swap', lab: null, bench: null, note: 'The lab has one Ollama client in _shared/llm; nothing swaps models yet.' }
      ],
      fw: ['Hand-built: the Ollama client in _shared/llm', 'Provider SDKs directly (the paper finds this is what production harnesses do)'],
      gap: 'Caching and the per-model prompt matrix are the two most common production patterns with no lab example.' },
    { id: 'F2', kind: 'foundation', name: 'Extensibility and protocols', sheet: null,
      line: 'Tools, MCP, skills, deferred loading, ACP and A2A.',
      primary: [], ref: 'ref-ext',
      ev: { lvl: 'obs', txt: 'Skills in 9 of 11 harnesses, MCP in 8, ACP in 6, A2A only in Gemini CLI' },
      patterns: [['MCP Tools', 0]],
      paper: ['Deferred Loading', 'Protocol Interfaces', 'Skills (capability bundles)', 'Conditional Activation', 'Minimal-Core / Extension-Host'],
      chain: [
        { p: 7, pat: 'Tool design', lab: 's3-tool-design', bench: 'tool-use' },
        { p: 1, pat: 'Deferred Loading', lab: 's3-deferred-tools', bench: null },
        { p: 1, pat: 'Skills', lab: 's3-skills', bench: null },
        { p: 7, pat: 'MCP Tools', lab: 's3-mcp-fastmcp', bench: null, note: 'Also s3-mcp-python (manual schema) and s3-mcp-client (LangGraph).' }
      ],
      fw: ['Hand-built: skills and deferred loading', 'FastMCP and the MCP Python SDK', 'Claude Agent SDK: skills, hooks, subagents', 'ACP and A2A: protocols, not frameworks'],
      gap: 'No ACP or A2A example. The paper recommends an ACP server with sub-agents kept in-process.' },
    { id: 'L1', kind: 'layer', name: 'System anatomy', sheet: 1,
      line: 'The loop, the roles and what an agent is made of.',
      primary: [7, 9], ref: 'ref-anatomy',
      ev: { lvl: 'obs', txt: 'All 11 harnesses share the same seven subsystems; none imports a general-purpose framework in its runtime' },
      patterns: [['Tool Use', 1], ['ReAct', 1], ['Framework Swap', 1], ['Role-Based Crew', 0]],
      paper: ['Template Method', 'Client/Server Harness'],
      chain: [
        { p: 7, pat: 'Tool Use', lab: 's2-react-loop', bench: 'tool-use' },
        { p: 7, pat: 'ReAct', lab: 's2-react-loop', bench: 'react' },
        { p: 7, pat: 'Framework Swap', lab: 's1-dynamic-agent', bench: 'fw-swap' },
        { p: 9, pat: 'Role-Based Crew', lab: null, bench: null, note: 'Only agent-bench plans this.' }
      ],
      fw: ['Hand-built ReAct loop (the control)', 'LangGraph, CrewAI, AG2: implemented in agent-bench', 'Claude Agent SDK, OpenAI Agents SDK: harness SDKs, not yet in the bench'],
      gap: 'No entry layer (gateway, tenant, identity) and no role crew in the lab.' },
    { id: 'L2', kind: 'layer', name: 'Orchestration', sheet: 2,
      line: 'Planning, routing and control: who does what, in what order.',
      primary: [10, 11, 13], ref: 'ref-orch',
      ev: { lvl: 'part', txt: 'Coordinator-worker in 7 harnesses; recursive composition in 4, config-gated or opt-in in 2 more' },
      patterns: [['Plan-and-Execute', 0], ['Orchestrator-Worker', 0]],
      paper: ['Recursive Composition', 'Context Forking'],
      chain: [
        { p: 10, pat: 'Fixed pipeline vs dynamic agent', lab: 's1-fixed-pipeline', bench: null, note: 'Compared against s1-dynamic-agent.' },
        { p: 11, pat: 'Plan-and-Execute', lab: 's1-decomposition', bench: null },
        { p: 13, pat: 'Orchestrator-Worker', lab: 's5-orchestrator', bench: null, note: 'README only.' },
        { p: 11, pat: 'Context Forking', lab: null, bench: null, tag: 'gap' }
      ],
      fw: ['Hand-built fixed pipeline (the control)', 'LangGraph graphs, Microsoft Agent Framework graph workflows', 'Google ADK sequential, parallel and loop agents', 'CrewAI Flows, Strands graph and swarm'],
      gap: 'No router, scheduler or replan loop. Recursive composition and context forking are in production harnesses and absent here.' },
    { id: 'L3', kind: 'layer', name: 'Delegation lifecycle', sheet: 3,
      line: 'Task contract in, state machine, validated result out.',
      primary: [], ref: null,
      ev: { lvl: 'des', txt: 'Design spec. The paper does not report task contracts or task state machines in the 11 harnesses.' },
      patterns: [],
      paper: [],
      chain: [
        { p: 13, pat: 'Worker brief (contract)', lab: 's5-briefs', bench: null, tag: 'defer', note: 'README only.' },
        { p: 14, pat: 'Result envelope validation', lab: 's6-outer-verify', bench: null, tag: 'defer' }
      ],
      fw: ['OpenAI Agents SDK handoffs', 'Microsoft Agent Framework and Google ADK: task and workflow state'],
      gap: 'Defer until a benchmark shows that lossy handoffs cost quality. No principle covers this layer yet; the candidate is in the Principles tab.' },
    { id: 'L4', kind: 'layer', name: 'Inter-agent communication', sheet: 4,
      line: 'Four coordination patterns and optional message plumbing.',
      primary: [], ref: null,
      ev: { lvl: 'des', txt: 'Design spec. 8 of 9 multi-agent harnesses coordinate in-process; A2A appears only in Gemini CLI.' },
      patterns: [],
      paper: [],
      chain: [
        { p: 12, pat: 'Orchestrator-mediated (default)', lab: 's5-orchestrator', bench: null, tag: 'defer', note: 'README only.' }
      ],
      fw: ['A2A: Google ADK; one harness in the paper', 'Everything else in the sheet (broker, dead-letter queue) is deliberately optional'],
      gap: 'Defer. The paper\u2019s evidence points the other way: keep sub-agents in-process.' },
    { id: 'L5', kind: 'layer', name: 'State, memory and context', sheet: 5,
      line: 'Three state tiers, storage, and how context is rebuilt per call.',
      primary: [1, 2, 3, 4, 5, 6], ref: 'ref-memory',
      ev: { lvl: 'obs', txt: 'LLM summarisation in 9 harnesses (threshold-triggered compaction in 7); JIT repo context in 8; none uses embeddings for code retrieval' },
      patterns: [['RAG-as-Tool', 0], ['Memory', 0], ['GraphRAG', 0]],
      paper: ['Event Sourcing', 'LLM Summarisation', 'JIT Repo Context', 'Agent-Maintained Memory', 'Lineage Compaction', 'Session-Tree Version Control'],
      chain: [
        { p: 1, pat: 'LLM Summarisation (compaction)', lab: 's4-compaction', bench: null },
        { p: 1, pat: 'Working memory (scratchpad)', lab: 's4-scratchpad', bench: null },
        { p: 4, pat: 'Memory', lab: 's4-episodic', bench: null },
        { p: 6, pat: 'RAG-as-Tool', lab: 's4-semantic', bench: null },
        { p: 3, pat: 'Agent-Maintained Memory', lab: null, bench: null, tag: 'gap' }
      ],
      fw: ['Hand-built compaction and SQLite memory (the controls)', 'LangGraph checkpointer; OpenAI sessions; ADK session state; Microsoft Agent Framework checkpointing'],
      gap: 'Shared task state and concurrent writes (sheet 5, panels A and D) have no example. The paper\u2019s no-embeddings result is about code retrieval, not conversation memory.' },
    { id: 'L6', kind: 'layer', name: 'Parallel execution', sheet: 6,
      line: 'Fan-out, join barrier, aggregation and its cost.',
      primary: [12], ref: null,
      ev: { lvl: 'des', txt: 'Design spec. The paper reports no parallel multi-agent execution in the 11 harnesses.' },
      patterns: [['Parallel Fan-out', 0]],
      paper: [],
      chain: [
        { p: 12, pat: 'Parallel Fan-out', lab: 's5-parallel', bench: null, tag: 'defer', note: 'README only. Anthropic reports about 15x the tokens for multi-agent (vendor figure).' }
      ],
      fw: ['LangGraph Send API', 'Google ADK ParallelAgent', 'CrewAI crews'],
      gap: 'Defer until CPCD shows fan-out earns its token cost against the single-agent control.' },
    { id: 'L7', kind: 'layer', name: 'Failure, recovery and human-in-the-loop', sheet: 7,
      line: 'Bounded retries, guarded side effects, approvals the runtime enforces.',
      primary: [8, 20], ref: null,
      ev: { lvl: 'part', txt: 'Stuck detection in 5 harnesses; turn-level checkpoint in 4 (Pi conversation only). Idempotency and cancellation propagation are design spec.' },
      patterns: [['HITL', 0], ['Dry-Run (Approval Gate)', 0], ['Model Fallback Chain', 0], ['Decision Budget', 0]],
      paper: ['Stuck Detection', 'Turn-Level Checkpoint'],
      chain: [
        { p: 8, pat: 'Failure modes and fixes', lab: 's2-failure-modes', bench: null },
        { p: 20, pat: 'Decision Budget', lab: 's7-budget', bench: null },
        { p: 20, pat: 'Dry-Run (Approval Gate) / HITL', lab: 's7-approval', bench: null, note: 'README only.' },
        { p: 8, pat: 'Turn-Level Checkpoint', lab: null, bench: null, tag: 'gap' },
        { p: 20, pat: 'Idempotent side effects', lab: null, bench: null, tag: 'defer' }
      ],
      fw: ['Hand-built budget and approval gate', 'LangGraph interrupt() and checkpointer', 'Microsoft Agent Framework human approval', 'OpenAI Agents SDK approvals', 'CrewAI @human_feedback and @persist'],
      gap: 'Turn-level checkpoint and resume is observed in production and missing here: build that first.' },
    { id: 'L8', kind: 'layer', name: 'Security, observability and evaluation', sheet: 8,
      line: 'Trust boundaries, one correlated trace, evaluation signals.',
      primary: [14, 15, 16, 17, 18, 19], ref: 'ref-obs',
      ev: { lvl: 'obs', txt: 'Policy-as-code in 6 harnesses; untrusted-content delimiting in 2; syntax-aware permissioning in 3; OpenTelemetry in 2' },
      patterns: [['Reflection', 0], ['CoVe', 0], ['LLM-as-Judge', 0], ['Trace-and-Score', 0], ['CPCD', 1], ['Pareto', 0], ['Degradation Curve', 0], ['Guardrails', 0], ['Adversarial Stress', 0], ['Prompt Optimisation', 1], ['Self-Critique', 1], ['Recursive Harness', 0]],
      paper: ['Policy-as-Code', 'Middleware Pipeline', 'Reflection Loop', 'Outer Verification Loop', 'Self-Improving Skill Loop', 'Syntax-Aware Command Permissioning', 'Untrusted-Content Delimiting'],
      chain: [
        { p: 14, pat: 'Outer Verification / LLM-as-Judge', lab: 's6-outer-verify', bench: null },
        { p: 15, pat: 'Trace-and-Score', lab: 's2-loop-tracing', bench: null, note: 'Plus s7-tracing (README, shared tracer).' },
        { p: 15, pat: 'CPCD', lab: null, bench: 'cpcd', note: 'The CPCD run uses Ollama, where cost is $0.00, so it cannot rank frameworks yet.' },
        { p: 16, pat: 'Replay suite', lab: 's6-replay', bench: null, note: 'README only.' },
        { p: 15, pat: 'Prompt Optimisation', lab: null, bench: 'prompt-opt' },
        { p: 20, pat: 'Policy-as-Code / Guardrails', lab: 's7-policy', bench: null },
        { p: 20, pat: 'Untrusted-Content Delimiting', lab: 's2-content-taint', bench: null }
      ],
      fw: ['Hand-built tracer, policy and verifier (the controls)', 'OpenAI Agents SDK tracing (on by default)', 'Strands OpenTelemetry', 'Claude Agent SDK hooks and permissions', 'DSPy for prompt optimisation'],
      gap: 'No cross-agent trace correlation, no OTel export, and the paper\u2019s policy floor under bypass modes has no example.' }
  ];

  /* ---- S0 to S7: how the lab matures one agent ------------------------------------- */
  var stages = [
    { s: 'S0', name: 'Minimal baseline', st: 'planned', note: 'The paper\u2019s 90-line harness, bash tool only, used as the control row. Not built.' },
    { s: 'S1', name: 'Workflow to agent',  st: 'code', note: 'Fixed pipeline, decomposition, dynamic agent.' },
    { s: 'S2', name: 'Agent loop',         st: 'code', note: 'ReAct, failure modes, tracing, content taint.' },
    { s: 'S3', name: 'Tools and protocols', st: 'code', note: 'Tool design, MCP client and servers, skills, deferred loading.' },
    { s: 'S4', name: 'Memory and context', st: 'code', note: 'Scratchpad, compaction, episodic, semantic.' },
    { s: 'S5', name: 'Multi-agent',        st: 'readme', note: 'Orchestrator-worker, parallel workers, worker briefs. READMEs only.' },
    { s: 'S6', name: 'Evaluation',         st: 'mixed', note: 'Outer verify runs. Answer grader, tool grader and replay suite are READMEs.' },
    { s: 'S7', name: 'Production controls', st: 'mixed', note: 'Policy-as-code runs. Budget and tracing live in _shared. Approval gate and eval gate are READMEs.' }
  ];

  return { LAB: LAB, BENCH: BENCH, lab: lab, bench: bench, principles: principles, candidates: candidates,
           secondary: secondary, pp: pp, paperPatterns: paperPatterns, sheets: sheets, layers: layers, stages: stages };
})();
