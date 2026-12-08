export interface ResearchInterest {
  number: string;
  title: string;
  description: string;
}

export interface ResearchQuestion {
  id: string;
  question: string;
}

export interface RelatedWorkItem {
  title: string;
  summary: string;
}

export interface ExperimentalSetupItem {
  label: string;
  detail: string;
}

export interface ResultsTableRow {
  model: string;
  columns: string[];
}

export interface ResearchWork {
  slug: string;
  number: string;
  title: string;
  category: string;
  workType:
    | "Final-Year Research Project"
    | "Reproduction Study"
    | "Exploratory Research";
  status: string;
  date: string;
  datasetSummary: string;
  collaborators: string;
  shortDescription: string;
  methodologyNote: string;
  abstract: string;
  motivation: string[];
  researchQuestions: ResearchQuestion[];
  relatedWork: RelatedWorkItem[];
  methodologyDescription: string;
  pipelineStages: {
    step: string;
    label: string;
    isTerminal?: boolean;
  }[];
  datasetDetails: string;
  experimentalSetup: ExperimentalSetupItem[];
  resultsStatus: string;
  resultsDescription: string;
  resultsHeaders: string[];
  resultsRows: ResultsTableRow[];
  limitations: string;
  futureDirections: string;
  resources: {
    codeUrl?: string;
    codeLabel?: string;
    datasetUrl?: string;
    datasetLabel?: string;
    paperNote: string;
  };
}

export const RESEARCH_INTERESTS: ResearchInterest[] = [
  {
    number: "01",
    title: "AGENTIC AI AND AUTONOMOUS SYSTEMS",
    description:
      "LLM-based agents, tool use, autonomous workflows, reasoning, multi-agent systems, dynamic agent integration and reliable agent architectures.",
  },
  {
    number: "02",
    title: "AI OPTIMIZATION",
    description:
      "Inference optimization, computational efficiency, model compression, resource-aware AI and optimization of intelligent systems.",
  },
  {
    number: "03",
    title: "EFFICIENT MACHINE LEARNING",
    description:
      "Parameter-efficient fine-tuning, LoRA, IA3, efficient adaptation and low-resource machine learning.",
  },
  {
    number: "04",
    title: "AI FOR CYBERSECURITY",
    description:
      "Network intrusion detection, anomaly detection, security analytics and machine learning for network traffic.",
  },
  {
    number: "05",
    title: "APPLIED AI AND ML SYSTEMS",
    description:
      "Practical machine learning systems, model evaluation, reproducibility and deployment.",
  },
];

export const RESEARCH_WORKS: ResearchWork[] = [
  {
    slug: "network-traffic-anomaly-detection",
    number: "01",
    title: "AI-Driven Network Traffic Anomaly Detection",
    category: "AI for Cybersecurity",
    workType: "Final-Year Research Project",
    status: "Final-year research project",
    date: "2025 — 2026",
    datasetSummary: "CSE-CIC-IDS2018",
    collaborators: "Daffodil International University",
    shortDescription:
      "CSE-CIC-IDS2018-based network traffic classification and evaluation of multiple machine-learning models.",
    methodologyNote:
      "Dataset & Methodology: CSE-CIC-IDS2018 · Flow preprocessing & comparative model evaluation",
    abstract:
      "A network intrusion detection research project using the CSE-CIC-IDS2018 dataset. The work focuses on reproducible network traffic preprocessing, leakage-free feature normalization, anomaly classification, and systematic comparative evaluation of machine learning models across benign and attack flow categories.",
    motivation: [
      "Modern network intrusion detection systems face severe class imbalance, high-dimensional flow features, and shifting attack signatures. Many existing studies apply normalization before train-test splitting or rely on random row sampling, which introduces data leakage and inflates reported accuracy.",
      "Building a strict, reproducible preprocessing and evaluation pipeline is essential to measure how well classifiers generalize to unseen network traffic rather than memorizing flow artifacts.",
    ],
    researchQuestions: [
      {
        id: "RQ1",
        question:
          "How do flow-level cleaning, infinity/NaN handling, and train-only feature scaling affect false-positive rates and minority-class recall on CSE-CIC-IDS2018?",
      },
      {
        id: "RQ2",
        question:
          "How do gradient-boosted decision trees and neural tabular baselines compare under strict comparative evaluation?",
      },
    ],
    relatedWork: [
      {
        title: "CSE-CIC-IDS2018 Benchmark Dataset",
        summary:
          "Canadian Institute for Cybersecurity — primary network intrusion flow dataset and CICFlowMeter feature taxonomy.",
      },
      {
        title: "Bibliography Note",
        summary:
          "Full literature review citations are maintained in the final-year thesis documentation and will be linked upon completion.",
      },
    ],
    methodologyDescription:
      "The experimental pipeline separates raw traffic ingestion, deterministic cleaning, train-only scaling, model training, and comparative evaluation into isolated stages.",
    pipelineStages: [
      { step: "01. INGESTION", label: "Raw Flow CSVs" },
      { step: "02. CLEANING", label: "NaN & Inf Removal" },
      { step: "03. PREPROCESS", label: "Train-Only Scaling" },
      { step: "04. TRAINING", label: "ML / DL Baselines" },
      { step: "05. EVALUATION", label: "Macro-F1 & Recall", isTerminal: true },
    ],
    datasetDetails:
      "CSE-CIC-IDS2018 labeled network flow captures across benign traffic and intrusion categories (Brute Force, DoS, DDoS, Web Attacks, Infiltration, Botnet) extracted via CICFlowMeter.",
    experimentalSetup: [
      {
        label: "Dataset & Preprocessing",
        detail:
          "CSE-CIC-IDS2018 flow captures; duplicate header stripping, infinity/NaN filtering, and train-split feature scaling.",
      },
      {
        label: "Models Evaluated",
        detail:
          "Classical ML and gradient-boosted baselines (scikit-learn, CatBoost) alongside PyTorch tabular models.",
      },
      {
        label: "Hyperparameters",
        detail:
          "Fixed random seeds and unified validation splits; final tuned configurations documented in project configs.",
      },
      {
        label: "Evaluation Metrics",
        detail:
          "Macro-F1, Per-Class Recall, False Positive Rate (FPR), and inference throughput.",
      },
    ],
    resultsStatus: "PENDING FINAL RUNS",
    resultsDescription:
      "Comparative metric tables will be populated once all final-year evaluation runs are verified. Only actual, reproducible experimental results will be displayed here.",
    resultsHeaders: ["Model", "Macro-F1", "Recall", "Status"],
    resultsRows: [
      {
        model: "Baseline Classifiers",
        columns: ["—", "—", "In Evaluation"],
      },
    ],
    limitations:
      "CSE-CIC-IDS2018 relies on simulated enterprise traffic from 2018 and flow-level metadata, which limits visibility into encrypted application payloads.",
    futureDirections:
      "Investigate cross-dataset generalization across newer intrusion benchmarks and lightweight inference optimization for resource-constrained network edge deployment.",
    resources: {
      datasetUrl: "https://www.unb.ca/cic/datasets/ids-2018.html",
      datasetLabel: "CSE-CIC-IDS2018 Dataset",
      paperNote: "Thesis Report & Repository Links: In Preparation",
    },
  },
  {
    slug: "peft-low-resource-reproduction",
    number: "02",
    title: "Parameter-Efficient Fine-Tuning Reproduction",
    category: "Efficient Machine Learning",
    workType: "Reproduction Study",
    status: "Research reproduction in progress",
    date: "2025 — PRESENT",
    datasetSummary: "AG News, Amazon Polarity",
    collaborators: "Independent Study",
    shortDescription:
      "Experimental comparison of LoRA, IA3 and LayerNorm-based approaches using DistilBERT for text classification on AG News and Amazon Polarity.",
    methodologyNote:
      "Focus: Experimental reproducibility, classification performance and parameter efficiency",
    abstract:
      "An experimental reproduction project investigating LoRA, IA3, and LayerNorm-based adaptation for DistilBERT text classification using AG News and Amazon Polarity, focusing on experimental reproducibility, classification performance, and parameter efficiency.",
    motivation: [
      "Parameter-efficient fine-tuning (PEFT) methods reduce memory and storage overhead by updating only a small subset of weights, yet empirical behavior on compact encoder backbones like DistilBERT can differ significantly from large decoder models.",
      "Reproducing LoRA, IA3, and LayerNorm tuning under controlled conditions verifies their practical efficiency trade-offs in low-resource compute environments.",
    ],
    researchQuestions: [
      {
        id: "RQ1",
        question:
          "How closely do LoRA, IA3, and LayerNorm-based adaptation match full fine-tuning accuracy on DistilBERT across AG News and Amazon Polarity?",
      },
      {
        id: "RQ2",
        question:
          "What is the exact trade-off between trainable parameter count, peak GPU memory, and classification performance across each adaptation regime?",
      },
    ],
    relatedWork: [
      {
        title: "LoRA: Low-Rank Adaptation of Large Language Models",
        summary:
          "Injects trainable rank-decomposition matrices into transformer attention projections while freezing base weights.",
      },
      {
        title:
          "IA3: Infused Adapter by Inhibiting and Amplifying Inner Activations",
        summary:
          "Learns element-wise rescaling vectors for keys, values, and feed-forward activations with minimal parameter overhead.",
      },
      {
        title: "LayerNorm & DistilBERT Adaptation",
        summary:
          "Baseline comparison updating only normalization parameters on the 6-layer DistilBERT encoder.",
      },
    ],
    methodologyDescription:
      "All adaptation regimes share an identical tokenization pipeline, frozen DistilBERT backbone, and multi-seed evaluation harness so differences reflect only the adaptation mechanism.",
    pipelineStages: [
      { step: "01. BENCHMARKS", label: "AG News / Amazon" },
      { step: "02. BACKBONE", label: "DistilBERT (Frozen)" },
      { step: "03. ADAPTATION", label: "LoRA / IA3 / LayerNorm" },
      {
        step: "04. EVALUATION",
        label: "Accuracy & Param Ratio",
        isTerminal: true,
      },
    ],
    datasetDetails:
      "AG News (4-class topic classification) and Amazon Polarity (binary sentiment classification), evaluated under controlled low-resource training subsets and standard test splits.",
    experimentalSetup: [
      {
        label: "Datasets",
        detail:
          "AG News (4-class topic classification) and Amazon Polarity (binary sentiment classification).",
      },
      {
        label: "Backbone & Methods",
        detail:
          "DistilBERT (distilbert-base-uncased) with Full Fine-Tuning, LoRA, IA3, and LayerNorm adaptation.",
      },
      {
        label: "Hyperparameters",
        detail:
          "Shared sequence truncation, batch sizes, and fixed random seeds across runs; exact configs tracked in GitHub.",
      },
      {
        label: "Evaluation Metrics",
        detail:
          "Test Accuracy, Macro-F1, Trainable Parameter Count, and Peak VRAM.",
      },
    ],
    resultsStatus: "REPRODUCTION IN PROGRESS",
    resultsDescription:
      "Comparative accuracy and parameter-efficiency tables will be published here once all multi-seed experimental runs finish. No unverified or preliminary metrics are displayed.",
    resultsHeaders: ["Method", "AG News", "Amazon Polarity", "Status"],
    resultsRows: [
      {
        model: "Full / LoRA / IA3 / LayerNorm",
        columns: ["—", "—", "In Progress"],
      },
    ],
    limitations:
      "Results on a 66M-parameter distilled encoder may not linearly extrapolate to larger decoder-only language models.",
    futureDirections:
      "Explore quantized adaptation (QLoRA) and structured pruning under tight memory and latency budgets.",
    resources: {
      codeUrl: "https://github.com/2bsyed/peft-low-resource-reproduction",
      codeLabel: "GitHub Repository",
      paperNote: "Reproduction Note: Pending Final Multi-Seed Runs",
    },
  },
  {
    slug: "agentic-ai-dynamic-multi-agent-systems",
    number: "03",
    title: "Agentic AI and Dynamic Multi-Agent Systems",
    category: "Agentic AI and Autonomous Systems",
    workType: "Exploratory Research",
    status: "Research exploration",
    date: "2026 — PRESENT",
    datasetSummary: "Conceptual & Systems Exploration",
    collaborators: "Independent Exploration",
    shortDescription:
      "An exploratory research direction investigating dynamic integration of agents, adaptive agent orchestration and resource-aware multi-agent systems.",
    methodologyNote:
      "Focus: Dynamic agent integration, adaptive orchestration & resource-aware execution",
    abstract:
      "An exploratory research direction investigating how LLM-based agents can be dynamically integrated, routed, and coordinated under explicit latency, token, and tool-reliability constraints. Rather than relying on static agent topologies, this direction examines adaptive orchestration mechanisms that match task complexity to minimal capable agent configurations.",
    motivation: [
      "Static multi-agent pipelines often over-allocate reasoning steps and tool calls on routine subtasks while failing silently when external tools return unexpected outputs or partial failures.",
      "Understanding how to compose specialized agents dynamically—while keeping compute cost predictable and execution traceable—is essential for reliable real-world autonomous workflows.",
    ],
    researchQuestions: [
      {
        id: "RQ1",
        question:
          "How can task-routing policies dynamically select between single-agent tool use and multi-agent collaboration based on estimated task uncertainty and compute budget?",
      },
      {
        id: "RQ2",
        question:
          "What structured state-passing and verification contracts minimize cascading reasoning errors across heterogeneous subagents?",
      },
    ],
    relatedWork: [
      {
        title: "Tool-Use & Structured Reasoning Loops",
        summary:
          "Literature on iterative planning, tool verification, and schema-constrained action spaces in LLM agents.",
      },
      {
        title: "Multi-Agent Orchestration & Routing",
        summary:
          "Recent architectures studying hierarchical delegation, critique-refinement loops, and cost-aware model routing.",
      },
    ],
    methodologyDescription:
      "Currently in problem formulation and prototype design: mapping failure modes in static multi-agent pipelines and defining measurable reliability and resource-efficiency benchmarks.",
    pipelineStages: [
      { step: "01. TASK", label: "Complexity Profiling" },
      { step: "02. ROUTING", label: "Dynamic Selection" },
      { step: "03. EXECUTION", label: "Verified Tool Use" },
      {
        step: "04. SYNTHESIS",
        label: "Cost & Accuracy Audit",
        isTerminal: true,
      },
    ],
    datasetDetails:
      "Exploratory phase — evaluating candidate multi-step reasoning, tool-use, and software engineering benchmark suites for reproducible controlled evaluation.",
    experimentalSetup: [
      {
        label: "Scope",
        detail:
          "Exploratory system design and literature synthesis on dynamic agent composition and adaptive routing.",
      },
      {
        label: "Evaluation Axes",
        detail:
          "Task completion reliability, tool-call error recovery, total token consumption, and end-to-end latency.",
      },
    ],
    resultsStatus: "EXPLORATORY STAGE",
    resultsDescription:
      "This research direction is currently in the exploratory and problem-formulation phase. Empirical benchmarks will be published only after controlled experiments are designed and executed.",
    resultsHeaders: ["Direction", "Benchmark Suite", "Status"],
    resultsRows: [
      {
        model: "Dynamic Agent Routing & Verification",
        columns: ["In Design", "Exploratory"],
      },
    ],
    limitations:
      "Early-stage exploratory direction; formal hypotheses and standardized evaluation harnesses are still being scoped.",
    futureDirections:
      "Formalize a lightweight benchmark comparing static vs. dynamic agent topologies under fixed token and latency budgets.",
    resources: {
      paperNote: "Exploratory Notes & Prototype Specs: In Development",
    },
  },
];

export function getResearchWorkBySlug(slug: string): ResearchWork | undefined {
  return RESEARCH_WORKS.find((item) => item.slug === slug);
}

export function getAdjacentResearchWorks(slug: string): {
  prev: ResearchWork | null;
  next: ResearchWork | null;
} {
  const index = RESEARCH_WORKS.findIndex((item) => item.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? RESEARCH_WORKS[index - 1] : null,
    next: index < RESEARCH_WORKS.length - 1 ? RESEARCH_WORKS[index + 1] : null,
  };
}
