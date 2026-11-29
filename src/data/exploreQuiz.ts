// ============================================================
// CareerPilot AI — Explore Quiz (Interest Quiz)
// ============================================================
import type { ExploreQuestion } from '../types';

export const EXPLORE_QUESTIONS: ExploreQuestion[] = [
  {
    id: 'eq-01',
    prompt: 'What kind of problem excites you most?',
    options: [
      { label: 'Teaching machines to understand patterns', tags: ['AI', 'Machine Learning', 'Deep Learning'] },
      { label: 'Building apps people use every day', tags: ['Web Development', 'Frontend', 'Full Stack'] },
      { label: 'Keeping systems secure from attackers', tags: ['Cybersecurity', 'Networking'] },
      { label: 'Creating beautiful, intuitive interfaces', tags: ['UI/UX', 'Design', 'Frontend'] },
    ],
  },
  {
    id: 'eq-02',
    prompt: 'Which of these would you most enjoy working with?',
    options: [
      { label: 'Datasets, models, and experiments', tags: ['Data Science', 'Machine Learning', 'Statistics'] },
      { label: 'Code, APIs, and databases', tags: ['Backend', 'APIs', 'Databases'] },
      { label: 'Cloud infrastructure and pipelines', tags: ['Cloud', 'DevOps', 'Automation'] },
      { label: 'Wireframes, prototypes, and user flows', tags: ['UI/UX', 'Design', 'Mobile'] },
    ],
  },
  {
    id: 'eq-03',
    prompt: 'Which result would make you proudest?',
    options: [
      { label: 'An AI model that improves predictions by 20%', tags: ['AI', 'Machine Learning', 'Research'] },
      { label: 'A web app with 10k users', tags: ['Web Development', 'Full Stack', 'Problem Solving'] },
      { label: 'A cloud system that scales to millions of requests', tags: ['Cloud', 'DevOps', 'Automation'] },
      { label: 'A design that reduces user errors by 40%', tags: ['UI/UX', 'Design', 'Problem Solving'] },
    ],
  },
  {
    id: 'eq-04',
    prompt: 'Which topic would you most enjoy studying?',
    options: [
      { label: 'Statistics, probability, and linear algebra', tags: ['Mathematics', 'Statistics', 'Data Science'] },
      { label: 'Algorithms, data structures, and system design', tags: ['Problem Solving', 'Backend', 'Full Stack'] },
      { label: 'Networking protocols, OS internals, containers', tags: ['Networking', 'DevOps', 'Cloud'] },
      { label: 'Psychology of users and design principles', tags: ['UI/UX', 'Design', 'Mobile'] },
    ],
  },
  {
    id: 'eq-05',
    prompt: 'How do you prefer to work?',
    options: [
      { label: 'Experimenting and iterating on models/data', tags: ['Research', 'Data Science', 'AI'] },
      { label: 'Writing clean, testable, maintainable code', tags: ['Full Stack', 'Backend', 'Open Source'] },
      { label: 'Automating and optimising infrastructure', tags: ['DevOps', 'Cloud', 'Automation'] },
      { label: 'Collaborating with users and designers', tags: ['UI/UX', 'Design', 'Mobile'] },
    ],
  },
  {
    id: 'eq-06',
    prompt: 'Which tool sounds most interesting to learn?',
    options: [
      { label: 'PyTorch or TensorFlow for neural networks', tags: ['Deep Learning', 'AI', 'Machine Learning'] },
      { label: 'React and Node.js for web apps', tags: ['Frontend', 'Web Development', 'JavaScript'] },
      { label: 'Kubernetes and Terraform for infra', tags: ['Cloud', 'DevOps', 'Automation'] },
      { label: 'Figma for high-fidelity UI prototypes', tags: ['UI/UX', 'Design', 'Mobile'] },
    ],
  },
];
