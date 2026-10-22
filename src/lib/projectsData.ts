export type PortfolioProjectTypeBadge = { label: string };

export type PortfolioProjectCaseStudy = {
  problem: string;
  role: string;
  stack: string;
  result: string;
};

export type PortfolioProject = {
  id: number;
  title: string;
  eyebrow: string;
  description: string;
  outcome: string;
  metric: string;
  metricLabel: string;
  technologies: string[];
  githubLink: string;
  liveLink?: string;
  period: string;
  accent: 'cyan' | 'blue' | 'amber' | 'violet' | 'rose' | 'emerald';
  typeBadges: PortfolioProjectTypeBadge[];
  featured?: boolean;
  caseStudy: PortfolioProjectCaseStudy;
};

/**
 * Selected work only: every entry has a public proof link and a concrete result.
 * The ordering intentionally leads with systems depth, then research and product work.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    id: 1,
    title: 'ByteWatch',
    eyebrow: 'Real-time fraud operations',
    description:
      'A production-minded fraud platform spanning event ingestion, online features, hybrid ML + rules scoring, analyst workflows, drift monitoring, and retraining.',
    outcome: 'Designed the full path from transaction event to explainable analyst decision.',
    metric: '<50ms',
    metricLabel: 'end-to-end scoring',
    technologies: ['Kafka', 'Bytewax', 'XGBoost', 'Redis', 'FastAPI', 'MLflow'],
    githubLink: 'https://github.com/kulharshit21/bytewatch-fraud-platform',
    period: '2026',
    accent: 'cyan',
    typeBadges: [{ label: 'Streaming ML' }, { label: 'MLOps' }],
    featured: true,
    caseStudy: {
      problem:
        'Fraud teams need live behavioral context, traceable decisions, and feedback loops—not another offline classifier.',
      role:
        'System architecture, streaming feature pipeline, scoring API, model registry, observability, and analyst console.',
      stack:
        'Kafka, Bytewax, Redis, XGBoost, FastAPI, PostgreSQL, MLflow, Evidently, Docker.',
      result:
        'A working event-to-decision platform with persisted reason codes, model tracking, drift reports, and analyst feedback.',
    },
  },
  {
    id: 2,
    title: 'ExperimentIQ',
    eyebrow: 'Causal inference platform',
    description:
      'An end-to-end experimentation engine with statistical guardrails, GPU-trained uplift models, a grounded reporting agent, and a live SSE dashboard.',
    outcome: 'Validated Type I error and compared heterogeneous treatment-effect models against known ground truth.',
    metric: '0.0005',
    metricLabel: 'TARNet calibration MSE',
    technologies: ['PyTorch', 'XGBoost', 'FastAPI', 'React', 'SSE', 'NVIDIA NIM'],
    githubLink: 'https://github.com/kulharshit21/experimentiq',
    period: '2026',
    accent: 'violet',
    typeBadges: [{ label: 'Causal ML' }, { label: 'Statistics' }],
    featured: true,
    caseStudy: {
      problem:
        'Experiment dashboards often report lift without power checks, peeking protection, or treatment-effect calibration.',
      role:
        'Statistics engine, synthetic ground-truth generator, XGBoost T-Learner, PyTorch TARNet, API, and reporting UI.',
      stack:
        'Python, PyTorch, XGBoost, FastAPI, React, Server-Sent Events, NVIDIA NIM.',
      result:
        'Nominal 5% Type I error in null simulations; TARNet reached 4–7× lower calibration error than the baseline.',
    },
  },
  {
    id: 3,
    title: 'HybridDR-Net',
    eyebrow: 'Medical AI research',
    description:
      'A bidirectional cross-attention architecture combining DINOv2 and ConvNeXt for five-class diabetic-retinopathy grading and cross-domain transfer.',
    outcome: 'Accepted and presented at HCSET 2026, with limitations documented alongside results.',
    metric: '0.9475',
    metricLabel: 'source-domain QWK',
    technologies: ['PyTorch', 'DINOv2', 'ConvNeXt', 'Deep CORAL', 'MC-Dropout'],
    githubLink: 'https://github.com/kulharshit21/Research-Project-HybridDR-Net-',
    period: '2025–26',
    accent: 'rose',
    typeBadges: [{ label: 'Research' }, { label: 'Computer Vision' }],
    caseStudy: {
      problem:
        'Retinal grading models struggle with class imbalance, subtle grade boundaries, and performance loss across clinical datasets.',
      role:
        'Co-designed the dual-encoder fusion architecture, adaptation strategy, uncertainty analysis, and research reporting.',
      stack:
        'PyTorch, DINOv2-Large, ConvNeXt-Large, Deep CORAL, focal loss, MC-Dropout.',
      result:
        '92.86% accuracy on 98,750 images and 0.8173 QWK on an unseen target domain without target-label fine-tuning.',
    },
  },
  {
    id: 4,
    title: 'AetherTraffic',
    eyebrow: 'Physics-informed decision system',
    description:
      'Turns parking-violation and traffic data into hotspot detection, congestion forecasting, explainable risk, and optimized dispatch recommendations.',
    outcome: 'Advanced to Round 2 of Flipkart Gridlock 2.0 with a technical report and live dashboard.',
    metric: '298K',
    metricLabel: 'records analyzed',
    technologies: ['HDBSCAN', 'XGBoost', 'SHAP', 'LWR Theory', 'FastAPI'],
    githubLink: 'https://github.com/kulharshit21/aether-traffic',
    liveLink: 'https://aether-traffic.vercel.app/',
    period: '2026',
    accent: 'amber',
    typeBadges: [{ label: 'Applied ML' }, { label: 'Optimization' }],
    caseStudy: {
      problem:
        'Reactive parking enforcement misses where violations create the greatest network-level congestion impact.',
      role:
        'Physics-based congestion model, spatial clustering, demand forecasting, SHAP explanations, and dispatch optimization.',
      stack:
        'Python, HDBSCAN, XGBoost, SHAP, geospatial analysis, knapsack optimization, FastAPI.',
      result:
        'A stakeholder-facing decision system and 13-slide solution deck selected beyond Round 1.',
    },
  },
  {
    id: 5,
    title: 'TalentLens',
    eyebrow: 'Distributed talent intelligence',
    description:
      'A three-service analytics system that transforms large candidate and job datasets into skill-demand insights and low-latency recommendations.',
    outcome: 'Distributed ETL, interactive analytics, and a containerized recommendation API in one reproducible stack.',
    metric: '150K+',
    metricLabel: 'profiles + jobs processed',
    technologies: ['PySpark', 'AWS S3', 'FastAPI', 'React', 'Redux', 'Docker'],
    githubLink: 'https://github.com/kulharshit21/TalentLens',
    period: '2026',
    accent: 'emerald',
    typeBadges: [{ label: 'Data Engineering' }, { label: 'Full Stack' }],
    caseStudy: {
      problem:
        'Recruiting data is fragmented, expensive to aggregate, and slow to convert into useful market or candidate signals.',
      role:
        'PySpark ETL, Parquet analytics, recommendation API, dashboard state management, and container orchestration.',
      stack:
        'PySpark, AWS S3, Parquet, FastAPI, React, Redux Toolkit, Docker Compose.',
      result:
        'Processed 100K+ candidate profiles and 50K job posts; served top-five matches in under 100ms.',
    },
  },
  {
    id: 6,
    title: 'Autonomous KYC',
    eyebrow: 'Identity verification workflow',
    description:
      'A configurable four-stage identity workflow for document extraction, validation, face matching, liveness checks, and risk scoring.',
    outcome: 'One pipeline across Aadhaar, PAN, passports, and driving licences, including noisy image conditions.',
    metric: '<3s',
    metricLabel: 'verification flow',
    technologies: ['OCR', 'OpenCV', 'Face Match', 'Liveness', 'React', 'Node.js'],
    githubLink: 'https://github.com/kulharshit21/autonomous-kyc',
    period: '2026',
    accent: 'blue',
    typeBadges: [{ label: 'Computer Vision' }, { label: 'Product' }],
    caseStudy: {
      problem:
        'Manual identity checks are slow and inconsistent across document formats and real-world capture conditions.',
      role:
        'OCR and document pipeline, face and liveness stages, risk aggregation, API integration, and review dashboard.',
      stack:
        'OpenCV, OCR, face verification, liveness detection, React, Node.js, REST APIs.',
      result:
        'Automated 20+ field extractions and end-to-end scoring across four document types with sub-three-second processing.',
    },
  },
];
