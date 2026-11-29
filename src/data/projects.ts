// ============================================================
// CareerPilot AI — Project Templates per Career
// ============================================================
import type { Project } from '../types';

export const PROJECTS: Project[] = [
  // AI/ML Engineer
  {
    id: 'proj-01', careerIds: ['ai-ml-engineer', 'data-scientist'],
    title: 'Spam Email Classifier',
    summary: 'Build a Naive Bayes / Logistic Regression classifier on the SpamAssassin dataset. Evaluate precision/recall, deploy as a Flask API.',
    tags: ['NLP', 'Classification', 'Python', 'API'],
    difficulty: 'Beginner', estHours: 12,
    skillIds: ['python', 'ml', 'math-stats'],
    milestones: ['Dataset loaded & cleaned', 'Model trained (≥90% accuracy)', 'Flask API endpoint working', 'README with results'],
  },
  {
    id: 'proj-02', careerIds: ['ai-ml-engineer'],
    title: 'Image Classification with CNN',
    summary: 'Train a convolutional neural network on CIFAR-10 with PyTorch. Tune hyperparameters, log experiments with MLflow, achieve ≥80% test accuracy.',
    tags: ['Computer Vision', 'PyTorch', 'Deep Learning'],
    difficulty: 'Intermediate', estHours: 20,
    skillIds: ['deep-learning', 'python', 'ml'],
    milestones: ['Data loader + augmentation', 'CNN architecture defined', 'Training loop with validation', 'MLflow experiment tracking', 'Accuracy ≥80%'],
  },
  {
    id: 'proj-03', careerIds: ['ai-ml-engineer', 'data-scientist'],
    title: 'Recommendation Engine',
    summary: 'Collaborative filtering system (matrix factorisation) on MovieLens data. Build a simple web UI for personalised recommendations.',
    tags: ['Recommendation System', 'Matrix Factorisation', 'Python'],
    difficulty: 'Intermediate', estHours: 25,
    skillIds: ['ml', 'python', 'math-stats', 'backend-apis'],
    milestones: ['Data exploration & EDA', 'User-item matrix built', 'SVD model trained', 'Web UI for recommendations', 'Deployed locally'],
  },
  {
    id: 'proj-04', careerIds: ['ai-ml-engineer'],
    title: 'Fine-tune an LLM for Domain Q&A',
    summary: 'Fine-tune a small HuggingFace model (GPT-2 or DistilBERT) on a domain-specific Q&A dataset. Build a Gradio demo interface.',
    tags: ['NLP', 'LLM', 'Transformers', 'Gradio'],
    difficulty: 'Advanced', estHours: 35,
    skillIds: ['deep-learning', 'ml', 'python'],
    milestones: ['Dataset prepared', 'Baseline model evaluated', 'Fine-tuning complete', 'Gradio UI deployed', 'Model card written'],
  },

  // Data Scientist
  {
    id: 'proj-05', careerIds: ['ai-ml-engineer', 'data-scientist', 'data-analyst'],
    title: 'House Price Prediction',
    summary: 'End-to-end regression project on the Kaggle House Prices dataset — EDA, feature engineering, XGBoost, SHAP explanations.',
    tags: ['Regression', 'XGBoost', 'SHAP', 'EDA'],
    difficulty: 'Beginner', estHours: 15,
    skillIds: ['python', 'ml', 'math-stats', 'data-viz'],
    milestones: ['EDA notebook complete', 'Feature engineering done', 'XGBoost model trained', 'SHAP explanation plots', 'Kaggle submission'],
  },
  {
    id: 'proj-06', careerIds: ['data-scientist', 'data-analyst'],
    title: 'Sales Dashboard with Forecasting',
    summary: 'Analyse e-commerce sales data, build an interactive Plotly/Tableau dashboard, add a Prophet time-series forecast.',
    tags: ['Time Series', 'Forecasting', 'Tableau', 'Prophet'],
    difficulty: 'Intermediate', estHours: 20,
    skillIds: ['data-viz', 'python', 'math-stats', 'sql'],
    milestones: ['Data loaded from SQL', 'EDA and trend analysis', 'Prophet forecast model', 'Interactive dashboard built', 'Insights report written'],
  },

  // Data Analyst
  {
    id: 'proj-07', careerIds: ['data-analyst'],
    title: 'SQL Business Intelligence Report',
    summary: 'Write complex SQL queries on a Northwind/Chinook database to generate KPI reports, then visualise in Tableau Public.',
    tags: ['SQL', 'Business Intelligence', 'Tableau'],
    difficulty: 'Beginner', estHours: 10,
    skillIds: ['sql', 'data-viz'],
    milestones: ['DB schema understood', 'KPI queries written', 'Tableau dashboard built', 'PDF report exported'],
  },

  // Full Stack Developer
  {
    id: 'proj-08', careerIds: ['full-stack-developer'],
    title: 'Task Management App (React + Node)',
    summary: 'Full-stack todo app with React frontend, Express + PostgreSQL backend, JWT auth, and deployment to Render/Railway.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'REST API'],
    difficulty: 'Intermediate', estHours: 30,
    skillIds: ['react', 'javascript', 'backend-apis', 'sql'],
    milestones: ['DB schema + migrations', 'REST API with CRUD', 'React UI with state management', 'JWT auth flow', 'Deployed to cloud'],
  },
  {
    id: 'proj-09', careerIds: ['full-stack-developer', 'ux-designer'],
    title: 'Portfolio Website',
    summary: 'A personal portfolio site with projects, blog, and contact form. Responsive, accessible, and deployed to Vercel.',
    tags: ['HTML/CSS', 'JavaScript', 'Responsive', 'Deployment'],
    difficulty: 'Beginner', estHours: 12,
    skillIds: ['html-css', 'javascript', 'git'],
    milestones: ['Design wireframe', 'Hero + about section', 'Projects section', 'Contact form', 'Deployed to Vercel'],
  },

  // Cloud Engineer
  {
    id: 'proj-10', careerIds: ['cloud-engineer', 'devops-engineer'],
    title: 'AWS 3-Tier Architecture',
    summary: 'Deploy a simple web app using EC2, RDS, and an ALB on AWS. Use Terraform for infrastructure-as-code.',
    tags: ['AWS', 'Terraform', 'IaC', 'Architecture'],
    difficulty: 'Intermediate', estHours: 20,
    skillIds: ['cloud', 'devops', 'linux-networking'],
    milestones: ['Terraform modules written', 'VPC + subnets configured', 'EC2 + RDS deployed', 'ALB health checks passing', 'README with architecture diagram'],
  },

  // DevOps
  {
    id: 'proj-11', careerIds: ['devops-engineer', 'cloud-engineer'],
    title: 'CI/CD Pipeline with GitHub Actions',
    summary: 'Set up a full CI/CD pipeline for a containerised app: lint, test, build Docker image, push to registry, deploy to Kubernetes.',
    tags: ['CI/CD', 'Docker', 'Kubernetes', 'GitHub Actions'],
    difficulty: 'Intermediate', estHours: 18,
    skillIds: ['devops', 'cloud', 'git'],
    milestones: ['Dockerfile written', 'GitHub Actions workflow', 'Image pushed to registry', 'k8s deployment YAML', 'End-to-end pipeline green'],
  },

  // Cybersecurity
  {
    id: 'proj-12', careerIds: ['cybersecurity-analyst'],
    title: 'Application Security Review',
    summary: 'Review an application’s access controls and document a prioritized remediation plan.',
    tags: ['Access control', 'Review'], difficulty: 'Intermediate', estHours: 20,
    skillIds: ['security', 'linux-networking'],
    milestones: ['Assets inventoried', 'Access controls reviewed', 'Remediation report written'],
  },
  {
    id: 'proj-14', careerIds: ['cybersecurity-analyst'], title: 'Security Log Dashboard',
    summary: 'Summarize authentication events in a sample log and document trends for defenders.',
    tags: ['Monitoring', 'Python'], difficulty: 'Beginner', estHours: 10, skillIds: ['security','python'],
    milestones: ['Sample logs organized', 'Dashboard created', 'Findings documented'],
  },

  // UX Designer
  {
    id: 'proj-13', careerIds: ['ux-designer'],
    title: 'Mobile App UX Case Study',
    summary: 'Design a 10-screen mobile app in Figma: user research, personas, wireframes, hi-fi prototype, usability test report.',
    tags: ['Figma', 'Prototyping', 'User Research', 'Usability'],
    difficulty: 'Beginner', estHours: 15,
    skillIds: ['ui-ux', 'data-viz'],
    milestones: ['User research + personas', 'Wireframes (lo-fi)', 'Hi-fi Figma prototype', 'Usability test (3 users)', 'Case study written'],
  },
];

export const PROJECT_MAP = Object.fromEntries(PROJECTS.map(p => [p.id, p]));
