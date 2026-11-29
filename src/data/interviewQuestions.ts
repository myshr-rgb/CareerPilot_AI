// ============================================================
// CareerPilot AI — Interview Questions by Career
// ============================================================
import type { CareerId } from '../types';

export interface InterviewQuestion {
  id: string;
  careerId: CareerId;
  category: 'Technical' | 'Behavioural' | 'System Design';
  question: string;
  answer: string;
  tips?: string;
}

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  // AI/ML Engineer
  { id: 'iq-ml-01', careerId: 'ai-ml-engineer', category: 'Technical', question: 'Explain the bias-variance tradeoff.', answer: 'Bias is error from overly simplified assumptions (underfitting). Variance is error from sensitivity to small fluctuations in training data (overfitting). The optimal model balances both. Regularisation (L1/L2) reduces variance. More expressive models reduce bias but increase variance.', tips: 'Draw the U-shaped test error curve to illustrate.' },
  { id: 'iq-ml-02', careerId: 'ai-ml-engineer', category: 'Technical', question: 'How does gradient descent work?', answer: 'Gradient descent minimises a loss function by iteratively adjusting parameters in the direction of the negative gradient. Learning rate controls step size. Variants: SGD (single sample), Mini-batch GD, Adam (adaptive learning rates). Convergence depends on learning rate and loss landscape convexity.', tips: 'Mention Adam as the go-to optimizer.' },
  { id: 'iq-ml-03', careerId: 'ai-ml-engineer', category: 'System Design', question: 'Design an ML pipeline for real-time fraud detection.', answer: 'Key components: (1) Feature store for real-time + historical features. (2) Streaming ingestion (Kafka). (3) Low-latency model serving (sub-100ms) via REST/gRPC. (4) Model monitoring for data drift. (5) Fallback rules when model is uncertain. Trade-offs: precision vs recall, latency vs accuracy.', tips: 'Focus on latency requirements and monitoring.' },
  { id: 'iq-ml-04', careerId: 'ai-ml-engineer', category: 'Behavioural', question: 'Tell me about a model you built that underperformed and how you fixed it.', answer: 'Structure: situation → model → diagnosis (data issue? feature? hyperparams?) → fix → result. Focus on systematic debugging, not luck.', tips: 'Use the STAR method. Mention data quality as the most common culprit.' },

  // Data Scientist
  { id: 'iq-ds-01', careerId: 'data-scientist', category: 'Technical', question: 'What is the difference between correlation and causation?', answer: 'Correlation measures the statistical relationship between two variables. Causation implies one variable directly affects another. Correlation ≠ causation — a third confounding variable may explain both. Establishing causation requires controlled experiments (A/B tests) or causal inference methods (instrumental variables, diff-in-diff).', tips: 'Mention the classic ice cream/drowning correlation example.' },
  { id: 'iq-ds-02', careerId: 'data-scientist', category: 'Technical', question: 'How do you handle missing data?', answer: 'Options: (1) Delete rows/columns (if MCAR and small %). (2) Mean/median/mode imputation (simple, risks bias). (3) Model-based imputation (KNN, iterative). (4) Flag missingness as a feature. (5) Use algorithms that handle NaN natively (XGBoost). Choice depends on missing mechanism (MCAR/MAR/MNAR) and data volume.', tips: 'Always check WHY data is missing before imputing.' },

  // Data Analyst
  { id: 'iq-da-01', careerId: 'data-analyst', category: 'Technical', question: 'Write a SQL query to find the top 3 customers by revenue in each region.', answer: 'Use a window function: SELECT customer_id, region, revenue, RANK() OVER (PARTITION BY region ORDER BY revenue DESC) AS rnk FROM orders and filter WHERE rnk <= 3 in a CTE or subquery.', tips: 'Always partition before ranking in multi-category problems.' },
  { id: 'iq-da-02', careerId: 'data-analyst', category: 'Behavioural', question: 'Describe a time you found an insight that surprised stakeholders.', answer: 'Structure: data you were analysing → anomaly you spotted → investigation → insight → business action taken. Show curiosity and communication skills.', tips: 'Quantify the business impact.' },

  // Full Stack
  { id: 'iq-fs-01', careerId: 'full-stack-developer', category: 'Technical', question: 'Explain the difference between REST and GraphQL.', answer: 'REST uses fixed endpoints returning full resources; multiple trips needed for related data. GraphQL uses a single endpoint with declarative queries — clients specify exactly what fields they need, reducing over/under-fetching. REST is simpler; GraphQL excels for complex, nested data requirements.', tips: 'Mention that REST is still preferred for simple CRUD APIs.' },
  { id: 'iq-fs-02', careerId: 'full-stack-developer', category: 'System Design', question: 'How would you design a URL shortener like bit.ly?', answer: 'Components: (1) Base62 encoding of a unique ID for the short code. (2) DB table: short_code → long_url + created_at + clicks. (3) Redis cache for hot URLs. (4) Redirect 301 (cached) or 302 (trackable). Scale: horizontal web servers, DB sharding by short_code, CDN for static.', tips: 'Distinguish 301 vs 302 redirect trade-offs.' },

  // Cloud Engineer
  { id: 'iq-ce-01', careerId: 'cloud-engineer', category: 'Technical', question: 'What is the difference between IaaS, PaaS, and SaaS?', answer: 'IaaS (e.g., EC2): you manage OS, runtime, apps; provider manages hardware. PaaS (e.g., Heroku, App Engine): you manage just your app/data; provider manages infra + runtime. SaaS (e.g., Gmail): provider manages everything; you just use the app.', tips: 'Use the shared responsibility model diagram.' },

  // DevOps
  { id: 'iq-dv-01', careerId: 'devops-engineer', category: 'Technical', question: 'What is a Kubernetes Pod vs Deployment?', answer: 'A Pod is the smallest deployable unit — one or more containers sharing network/storage. A Deployment manages a ReplicaSet that keeps N identical Pods running and handles rolling updates + rollbacks. You almost never create Pods directly — Deployments do it for you.', tips: 'Mention that Pods are ephemeral; Deployments ensure desired state.' },

  // Cybersecurity
  { id: 'iq-sec-01', careerId: 'cybersecurity-analyst', category: 'Technical', question: 'What is the difference between symmetric and asymmetric encryption?', answer: 'Symmetric: same key encrypts and decrypts (AES). Fast, good for bulk data. Problem: key distribution. Asymmetric: public key encrypts, private key decrypts (RSA, ECC). Slower but solves key distribution. HTTPS uses asymmetric for key exchange, then symmetric for the session.', tips: 'Know that TLS 1.3 uses ECDHE for forward secrecy.' },

  // UX Designer
  { id: 'iq-ux-01', careerId: 'ux-designer', category: 'Technical', question: 'Walk me through your design process from brief to prototype.', answer: '(1) Research: stakeholder interviews, user interviews, competitive analysis. (2) Define: personas, journey maps, problem statement. (3) Ideate: sketches, information architecture. (4) Prototype: lo-fi wireframes → hi-fi Figma. (5) Test: usability sessions, iterate. (6) Handoff: design tokens, specs to devs.', tips: 'Show work from your portfolio at each step.' },
];

export const INTERVIEW_BY_CAREER: Record<string, InterviewQuestion[]> = INTERVIEW_QUESTIONS.reduce<Record<string, InterviewQuestion[]>>((acc, q) => {
  if (!acc[q.careerId]) acc[q.careerId] = [];
  acc[q.careerId].push(q);
  return acc;
}, {});
