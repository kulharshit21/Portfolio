export const featured = [
  {
    name: 'ContextForge AI',
    repo: 'contextforge-ai',
    domain: 'Agent memory',
    summary:
      'Coding agents lose context between sessions. ContextForge retrieves the decisions and bug reports relevant to the next task.',
    result: '83.3% of critical facts recalled',
    detail:
      'Across 30 scenarios, ContextForge recalled 83.3% of critical facts. Using only the most recent notes yielded 44% recall at the same token budget. The local tool ranks notes with BM25 and filters superseded facts before assembling a handoff.',
    stack: 'TypeScript, Python, SQLite',
  },
  {
    name: 'The Mild-Grade Challenge',
    repo: 'hybriddr-resolution-benchmark',
    domain: 'Medical imaging',
    summary:
      'Can a larger retinal image help a model catch mild diabetic retinopathy? I tested resolution and model choice across 33,213 screened images.',
    result: '95 runs across three datasets',
    detail:
      'Moving from 224 to 448 pixels raised the fusion model’s mild-grade F1 from 0.083 to 0.230. A simpler 448-pixel CNN reached 0.344 in roughly a third of the compute time.',
    stack: 'PyTorch, DINOv2, ConvNeXt',
  },
  {
    name: 'ByteWatch',
    repo: 'bytewatch-fraud-platform',
    domain: 'Streaming data',
    summary:
      'A fraud review console shows analysts which rules and model signals flagged each transaction.',
    result: '36 automated tests',
    detail:
      'Bytewax reads Kafka events and uses Redis to track transaction frequency and sudden location changes. XGBoost scores each event alongside explicit rules. The suite includes 28 Python and 8 TypeScript tests.',
    stack: 'Kafka, Redis, FastAPI, Next.js',
  },
];
export const more = [
  {
    name: 'PLE Pareto',
    repo: 'ple-pareto-pe',
    summary:
      'An engineering agent that works across drawings, spreadsheets and PDFs.',
    detail:
      'The agent reads selected files in a separate task container and checks CAD output before submission. Of 29 public development tasks, the number with a nonzero score rose from 10 to 18. Runner crashes fell from five to zero.',
    stack: 'Python, Docker, WebSockets',
  },
  {
    name: 'PlantOps Copilot',
    repo: 'PlantOps-Copilot',
    summary: 'A maintenance assistant that cites plant safety procedures.',
    detail:
      'The assistant combines equipment failure predictions with relevant manual excerpts to draft inspection checklists and work orders. PostgreSQL policies restrict records by plant and role.',
    stack: 'FastAPI, pgvector, scikit-learn',
  },
  {
    name: 'Solar filament segmentation',
    repo: 'solar-filament-final-draft',
    summary:
      'Detecting and separating overlapping structures in solar imagery.',
    detail:
      'YOLO proposes regions, Mask2Former maps structures and SAM refines boundaries. The pipeline produced 1,261 non-overlapping instances across 180 test images and ranked 77th on the final Kaggle leaderboard.',
    stack: 'YOLO11, Mask2Former, SAM 2.1',
  },
  {
    name: 'ExperimentIQ',
    repo: 'experimentiq',
    summary:
      'An A/B testing dashboard that estimates who benefits from a change.',
    detail:
      'On synthetic cohorts of over 10,000 rows, I compared two treatment-effect models. TARNet achieved a calibration mean squared error of 0.000518 versus 0.003505 for an XGBoost T-learner.',
    stack: 'PyTorch, XGBoost, React',
  },
  {
    name: 'CareLedger',
    repo: 'SEPM-CareLedger',
    summary:
      'A team capstone connecting hospital queues, prescriptions and patient consent.',
    detail:
      'Eight roles share a workspace with live wait estimates and priority handling for emergencies. Row-level policies cover 50 database tables. The test suite includes five end-to-end browser tests.',
    stack: 'Next.js, Supabase, Playwright',
    demo: 'https://careledgerlive.vercel.app/',
  },
  {
    name: 'Engineering workbench',
    repo: 'unified-engineering-workbench',
    summary: 'A desktop application for thermal simulation and 3D inspection.',
    detail:
      'The thermal solver distributes independent cases across a bounded thread pool. On 10,000 cases using a Ryzen AI 9 HX 370, eight threads ran 4.36 times as fast as a single thread.',
    stack: 'C++17, Qt 6, CMake',
  },
];
