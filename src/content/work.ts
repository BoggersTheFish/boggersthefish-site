import type { DrawingKind } from "@/components/SystemDrawing";
export type CaseStudy = {
  slug: string;
  title: string;
  category: "Research" | "Systems" | "Creative engineering";
  status: string;
  summary: string;
  question: string;
  approach: string;
  implemented: string[];
  outcome: string;
  limits: string;
  visual: DrawingKind;
  sources: { label: string; url: string; note: string }[];
};
export const work: CaseStudy[] = [
  {
    slug: "prime",
    title: "PRIME",
    category: "Research",
    status: "Published software",
    summary:
      "An AI proposal should have to earn its place in the system. PRIME makes that boundary explicit.",
    question:
      "How can a system decide what to investigate, revise its working representation and know when to abstain—without letting the mechanism proposing a change certify its own answer?",
    approach:
      "PRIME separates proposals from authority. A learned field can suggest where to look; declared evidence contracts and verifiers determine whether a change is accepted. The release studies selective information acquisition and continuing representation repair in finite, controlled settings.",
    implemented: [
      "Sequential evidence budgets, hard-risk filtering and minimum-sufficient-information choices.",
      "A representation lifecycle that can repair, retire and restore state while preserving provenance.",
      "Frozen tests, tamper checks, deterministic scientific replay and a reproducible release archive.",
    ],
    outcome:
      "The v1.0.0 deposit reports 97 authorised passes across 100 fresh worlds, with three legitimate identity abstentions and no wrong authorised worlds. Its RockSample companion improves on its frozen internal ablations while retaining a substantial gap to the privileged full-information oracle. These are reported release results, not new replications by this website.",
    limits:
      "Finite symbolic and controlled-Markov contracts. This is not a general-intelligence result, a proof of general safety, or a state-of-the-art planning claim. Published software means a versioned Zenodo deposit, not an assertion of journal peer review. The later v19 working repository is explicitly not an official release.",
    visual: "authority",
    sources: [
      {
        label: "PRIME v1.0.0 · Zenodo",
        url: "https://doi.org/10.5281/zenodo.22058441",
        note: "22 August 2026 · Software · MIT · DOI 10.5281/zenodo.22058441",
      },
      {
        label: "Later working checkpoint",
        url: "https://github.com/BoggersTheFish/prime-v19-checkpoint",
        note: "Unofficial and incomplete; kept separate from the published release.",
      },
    ],
  },
  {
    slug: "thinking-system",
    title: "Thinking System",
    category: "Research",
    status: "Alpha",
    summary:
      "Structured state, explicit constraints, and a verifier at the point where a proposal becomes accepted state.",
    question:
      "What changes when reasoning is represented as inspectable state and relationships, rather than relying on a convincing final sentence?",
    approach:
      "The programme begins with a substrate of nodes, edges and constraints. Residuals and tension help locate disagreement; proposed revisions then meet an explicit authority boundary. The public monorepo brings the kernel, graph dynamics and historical implementations into one research workspace.",
    implemented: [
      "A verifier-gated transaction kernel for a narrow supported domain.",
      "Wave-runner graph dynamics and arithmetic/observation verifiers.",
      "Content-addressed receipts, an offline CLI demonstration and limited graph-delta replay.",
    ],
    outcome:
      "The canonical repository identifies itself as v0.5.0-alpha.1. It makes the distinction between implemented kernel logic, compatibility facades and planned placeholders unusually explicit. That distinction is part of what makes the work inspectable.",
    limits:
      "Migration is incomplete. Receipt hashing does not prove a scientific claim; replay is limited to graph-delta reapplication with a matching base state. The implemented system is narrower than its research roadmap.",
    visual: "field",
    sources: [
      {
        label: "Canonical repository",
        url: "https://github.com/BoggersTheFish/thinking-system",
        note: "Alpha implementation, CLI and scope statement.",
      },
      {
        label: "Claims and evidence ledger",
        url: "https://github.com/BoggersTheFish/thinking-system/blob/main/docs/claims-and-evidence/claim-ledger.md",
        note: "Read the claim boundary alongside the architecture.",
      },
    ],
  },
  {
    slug: "enthusia",
    title: "Enthusia & server systems",
    category: "Creative engineering",
    status: "Public code",
    summary:
      "Markets, guilds and persistent worlds: engineering the systems that let a multiplayer community build its own stories.",
    question:
      "A persistent multiplayer world needs more than a collection of commands. How do ownership, trade, permissions and player interfaces remain coherent as the community grows?",
    approach:
      "My work includes the Enthusia plugin ecosystem: market stalls, economy integrations, guild systems and shared infrastructure. Public project documentation now also references BadgersMC. These are contributions within a wider server ecosystem, not a claim of sole ownership of every component.",
    implemented: [
      "Market-stall and sign-shop flows built around region ownership and inventory transactions.",
      "Guild territory, ranks and permissions connected to the surrounding plugin ecosystem.",
      "Java inventory interfaces and Bedrock-aware forms; persistence and platform integrations.",
    ],
    outcome:
      "The public repositories expose the engineering choices behind the player experience, including Kotlin/Paper components, integration boundaries and documented tests. The interesting problem is keeping the world consistent when different systems share the same players, items and land.",
    limits:
      "Repository documentation is evidence of the described implementation, not a live-service availability or uptime guarantee. Dependencies, ownership and licensing differ between projects; public visibility does not imply a uniform open-source licence.",
    visual: "world",
    sources: [
      {
        label: "EnthusiaMarket",
        url: "https://github.com/BoggersTheFish/EnthusiaMarket",
        note: "Market architecture and integration requirements; current documentation references BadgersMC.",
      },
      {
        label: "LumaGuilds",
        url: "https://github.com/BoggersTheFish/LumaGuilds",
        note: "Guild, claiming and cross-client systems.",
      },
      {
        label: "Earlier Enthusia overview",
        url: "/enthusia",
        note: "Retained context from the portfolio archive.",
      },
    ],
  },
  {
    slug: "photo-registry",
    title: "Photo Registry & Capture Studio",
    category: "Systems",
    status: "Private prototype",
    summary:
      "Tools for turning a collection of photographs and scans into a usable archive without losing the originals.",
    question:
      "How do you make a personal collection searchable and easier to organise while keeping the source material intact?",
    approach:
      "A local-first catalogue separates original images from descriptions, review decisions and derived views. Capture Studio extends the work into scanning sessions and document capture. The emphasis is on traceable changes and human review.",
    implemented: [
      "Local catalogue and metadata review workflows.",
      "Non-destructive organisation and duplicate review.",
      "Scanning-session and capture tooling, with explicit operational limitations.",
    ],
    outcome:
      "Local documentation describes working prototype workflows. The public portfolio shows the engineering intent and architecture only; source collections, identities and catalogue records remain private.",
    limits:
      "Not a public product or a production-readiness claim. Automated suggestions are not confirmed identities. OCR and capture reliability have separate verification gates. This site does not reproduce or expose the private archive.",
    visual: "capture",
    sources: [],
  },
  {
    slug: "adaptive-state",
    title: "Adaptive state abstraction",
    category: "Research",
    status: "Published software",
    summary:
      "What should a system remember? A bounded experiment in repairing, retaining and retiring representations.",
    question:
      "Under partial observability, the current observation may not be enough. Can held-out evidence justify a compact memory representation, and can the system retire it when it is no longer useful?",
    approach:
      "The experiment selects within a declared finite family of history programs. Regenerated episodes provide evidence for repair, retain or wait decisions. The policy, evidence contract and representation lifecycle are kept distinct.",
    implemented: [
      "An episode-regeneration, anytime-valid evidence gate.",
      "T-Maze control with a compact logical memory carrier and explicit baselines.",
      "Repair–retire–restore experiments, tamper-rejecting receipts and preserved evaluation protocols.",
    ],
    outcome:
      "The first sealed evaluation failed its 90% success gate: mean success was 79.786% across five seeds. A labelled post-hoc diagnostic identified optimiser instability. A separately frozen correction changed the TS optimiser setting and reported 99.998% success across twenty new seeds. The failed parent remains part of the result.",
    limits:
      "The correction is a separate evaluation, not a retroactive pass for v0.1. The supported claim concerns a finite declared program family; it does not establish unrestricted representation discovery, general POMDP learning or general intelligence.",
    visual: "authority",
    sources: [
      {
        label: "Versioned software deposit",
        url: "https://doi.org/10.5281/zenodo.21954123",
        note: "15 August 2026 · v0.2.0 · DOI 10.5281/zenodo.21954123",
      },
      {
        label: "Source, failed parent and correction",
        url: "https://github.com/BoggersTheFish/ts-adaptive-state-abstraction",
        note: "README documents protocols, results and reproduction commands.",
      },
    ],
  },
  {
    slug: "swarm",
    title: "BoggersTheSwarm",
    category: "Systems",
    status: "Private experiment",
    summary:
      "An experiment in coordinating agent work while keeping task boundaries, delivery uncertainty and review visible.",
    question:
      "How do you coordinate multiple pieces of agent work without confusing a queued task, a delivered instruction and a verified outcome?",
    approach:
      "The orchestration work treats dispatch, completion and review as distinct states. Bounded assignments, durable records and explicit stop conditions matter as much as the agent's answer. The diagram is a conceptual coordination map, not a claim of concurrent execution.",
    implemented: [
      "Prototype task queues and recorded dispatch states.",
      "Review paths for uncertain delivery and explicit stop controls.",
      "Experiments with coordinated workers and bounded recursive delegation.",
    ],
    outcome:
      "Local prototype work demonstrates individual coordination paths. The broader orchestration programme remains experimental; different versions have different completion gates.",
    limits:
      "No claim of arbitrary-depth reliability, unattended safety or production readiness. Internal prompts, session references and operational access details are private. A worker's report is evidence to inspect, not automatic proof of completion.",
    visual: "swarm",
    sources: [],
  },
  {
    slug: "database",
    title: "BoggersTheDatabase",
    category: "Systems",
    status: "Private infrastructure",
    summary:
      "Personal archival infrastructure built around source preservation, indexing and the difference between a record and an interpretation.",
    question:
      "How can a long-lived personal archive become useful without flattening every source, timestamp and interpretation into the same kind of fact?",
    approach:
      "Keep original material separate from normalised records and derived interpretations. Preserve provenance through indexing and search, and keep uncertainty attached to reconstructed context. The public diagram describes that separation; it contains no archive data.",
    implemented: [
      "Personal archival, indexing and search workflows.",
      "Source-aware records and derived views.",
      "Infrastructure for reconstruction and longitudinal analysis.",
    ],
    outcome:
      "An ongoing private infrastructure project. Its value is in making source material inspectable and retrievable while retaining the boundary between contemporary evidence and later interpretation.",
    limits:
      "No personal messages, identities, datasets or archive statistics are published here. This is a high-level project description, not an independently reproducible public benchmark or a claim of complete historical reconstruction.",
    visual: "archive",
    sources: [],
  },
  {
    slug: "boggersos",
    title: "BoggersOS",
    category: "Systems",
    status: "Private prototype",
    summary:
      "Experiments in personal computing, interfaces and a control plane where proposed actions meet explicit authority.",
    question:
      "What would a personal computing environment look like if actions, permissions and the evidence of execution were designed together?",
    approach:
      "The current private control-plane work separates proposed actions from scoped execution and recorded outcomes. It is distinct from the older public BogOS and bogbin experiments in verified reconstruction and operating-system concepts.",
    implemented: [
      "Local personal control-plane and interface prototypes.",
      "Durable task handling and scoped operations.",
      "Explicit approval and execution records for supported actions.",
    ],
    outcome:
      "A working prototype direction, documented locally, with capabilities and unfinished integrations kept separate. The older public experiments remain available in the lineage rather than being presented as the same release.",
    limits:
      "Not a general-purpose replacement operating system or a hardened isolation boundary. The public page deliberately omits endpoints, credentials, deployment details and private integrations.",
    visual: "authority",
    sources: [
      {
        label: "Earlier BogOS / bogbin experiments",
        url: "https://github.com/BoggersTheFish/bogbin",
        note: "Historical public work; not the source or release authority for the newer private control plane.",
      },
    ],
  },
  {
    slug: "remote",
    title: "BoggersRemote",
    category: "Systems",
    status: "Private prototype",
    summary:
      "Remote-computing tooling with durable jobs, bounded operations and explicit execution records.",
    question:
      "How can remote work remain inspectable when requests, execution and returned results happen across different computing environments?",
    approach:
      "The project explores a task-oriented control layer: define the operation, record its progress and distinguish completion from an unverified claim. Recovery and cancellation are part of the design.",
    implemented: [
      "Remote task and status tooling.",
      "Durable job records and bounded result handling.",
      "Prototype control interfaces for connected computing environments.",
    ],
    outcome:
      "An evolving private implementation. Local project documentation distinguishes the preserved earlier controller from later candidates with outstanding activation and verification gates.",
    limits:
      "The portfolio does not establish that every integration is active or every capability is verified. Operational endpoints, access configuration and machine details remain private.",
    visual: "swarm",
    sources: [],
  },
];
