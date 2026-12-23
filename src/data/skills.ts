export type SkillCategory = {
  name: string;
  /** Inner SVG markup for a 24x24 outline icon. */
  icon: string;
  tools: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: 'Programming, Analysis & Visualization',
    icon: '<polyline points="8 7 3 12 8 17"/><polyline points="16 7 21 12 16 17"/><line x1="13.5" y1="5" x2="10.5" y2="19"/>',
    tools: ['Python', 'SQL', 'R', 'Java', 'C++', 'pandas', 'NumPy', 'Power BI', 'Tableau', 'Dash'],
  },
  {
    name: 'Experimentation, Causal Inference & ML',
    icon: '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7.5 15h9"/>',
    tools: [
      'Causal Inference',
      'Experiment Design',
      'Hypothesis Testing',
      'Regression',
      'Forecasting',
      'scikit-learn',
      'LightGBM',
      'TensorFlow',
      'PyTorch',
      'Keras',
      'Simulation',
    ],
  },
  {
    name: 'Data & Analytics Engineering',
    icon: '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.5"/><path d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13"/><path d="M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5"/>',
    tools: [
      'dbt',
      'AWS Glue',
      'AWS Lambda',
      'Apache Airflow',
      'Apache Spark / PySpark',
      'Redshift',
      'PostgreSQL',
      'BigQuery',
      'Amazon S3',
      'Apache Iceberg',
      'Git',
      'Jenkins',
    ],
  },
  {
    name: 'LLM Applications & AI-Assisted Development',
    icon: '<path d="M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8z"/><path d="M18.5 16v5M16 18.5h5"/>',
    tools: [
      'Gemini API',
      'Prompt Engineering',
      'Sentence Transformers',
      'ChromaDB',
      'Embeddings',
      'Structured LLM Outputs',
      'Pydantic',
      'Streamlit',
      'Claude Code',
      'Codex',
      'Google Antigravity',
      'LLM-Assisted Workflows',
    ],
  },
];
