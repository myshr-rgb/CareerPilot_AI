// ============================================================
// CareerPilot AI — Learning Resources per Skill
// ============================================================
import type { SkillId } from '../types';

export interface Resource {
  id: string;
  skillId: SkillId;
  title: string;
  url: string;
  type: 'course' | 'tutorial' | 'docs' | 'practice' | 'book';
  estHours: number;
  level: 1 | 2 | 3;
}

export const RESOURCES: Resource[] = [
  // Python
  { id: 'r-py-01', skillId: 'python', title: 'Python for Everybody (Coursera)', url: 'https://www.coursera.org/specializations/python', type: 'course', estHours: 40, level: 1 },
  { id: 'r-py-02', skillId: 'python', title: 'Python Data Science Handbook', url: 'https://jakevdp.github.io/PythonDataScienceHandbook/', type: 'book', estHours: 20, level: 2 },
  { id: 'r-py-03', skillId: 'python', title: 'Real Python Tutorials', url: 'https://realpython.com', type: 'tutorial', estHours: 15, level: 2 },
  { id: 'r-py-04', skillId: 'python', title: 'Python Practice — HackerRank', url: 'https://www.hackerrank.com/domains/python', type: 'practice', estHours: 10, level: 1 },

  // SQL
  { id: 'r-sql-01', skillId: 'sql', title: 'SQL for Data Analysis (Mode Analytics)', url: 'https://mode.com/sql-tutorial/', type: 'tutorial', estHours: 8, level: 1 },
  { id: 'r-sql-02', skillId: 'sql', title: 'SQLZoo Interactive Practice', url: 'https://sqlzoo.net', type: 'practice', estHours: 6, level: 1 },
  { id: 'r-sql-03', skillId: 'sql', title: 'Advanced SQL for Query Tuning (pgExercises)', url: 'https://pgexercises.com', type: 'practice', estHours: 8, level: 3 },

  // Math & Stats
  { id: 'r-ms-01', skillId: 'math-stats', title: 'Khan Academy Statistics & Probability', url: 'https://www.khanacademy.org/math/statistics-probability', type: 'course', estHours: 20, level: 1 },
  { id: 'r-ms-02', skillId: 'math-stats', title: 'StatQuest with Josh Starmer (YouTube)', url: 'https://www.youtube.com/@statquest', type: 'tutorial', estHours: 15, level: 2 },
  { id: 'r-ms-03', skillId: 'math-stats', title: 'Mathematics for Machine Learning (Deisenroth)', url: 'https://mml-book.github.io/', type: 'book', estHours: 30, level: 3 },

  // Machine Learning
  { id: 'r-ml-01', skillId: 'ml', title: 'Andrew Ng ML Specialization (Coursera)', url: 'https://www.coursera.org/specializations/machine-learning-introduction', type: 'course', estHours: 60, level: 2 },
  { id: 'r-ml-02', skillId: 'ml', title: 'Hands-On ML with Scikit-Learn (O\'Reilly)', url: 'https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/', type: 'book', estHours: 40, level: 2 },
  { id: 'r-ml-03', skillId: 'ml', title: 'Kaggle ML Courses (free)', url: 'https://www.kaggle.com/learn', type: 'course', estHours: 20, level: 1 },
  { id: 'r-ml-04', skillId: 'ml', title: 'fast.ai Practical Deep Learning', url: 'https://course.fast.ai', type: 'course', estHours: 40, level: 2 },

  // Deep Learning
  { id: 'r-dl-01', skillId: 'deep-learning', title: 'Deep Learning Specialization — Andrew Ng', url: 'https://www.coursera.org/specializations/deep-learning', type: 'course', estHours: 80, level: 3 },
  { id: 'r-dl-02', skillId: 'deep-learning', title: 'PyTorch Tutorials (Official)', url: 'https://pytorch.org/tutorials/', type: 'docs', estHours: 20, level: 2 },
  { id: 'r-dl-03', skillId: 'deep-learning', title: 'Andrej Karpathy Zero to Hero Series', url: 'https://www.youtube.com/@AndrejKarpathy', type: 'tutorial', estHours: 20, level: 2 },

  // Data Viz
  { id: 'r-dv-01', skillId: 'data-viz', title: 'Data Visualization with Python (Coursera)', url: 'https://www.coursera.org/learn/python-for-data-visualization', type: 'course', estHours: 15, level: 1 },
  { id: 'r-dv-02', skillId: 'data-viz', title: 'Tableau Public Training', url: 'https://public.tableau.com/app/resources/learn', type: 'tutorial', estHours: 10, level: 1 },

  // DSA
  { id: 'r-dsa-01', skillId: 'dsa', title: 'NeetCode 150 — LeetCode Patterns', url: 'https://neetcode.io', type: 'practice', estHours: 40, level: 2 },
  { id: 'r-dsa-02', skillId: 'dsa', title: 'GeeksForGeeks DSA Self Paced', url: 'https://www.geeksforgeeks.org/data-structures/', type: 'tutorial', estHours: 30, level: 2 },

  // Git
  { id: 'r-git-01', skillId: 'git', title: 'Pro Git Book (Free Online)', url: 'https://git-scm.com/book/en/v2', type: 'book', estHours: 8, level: 1 },
  { id: 'r-git-02', skillId: 'git', title: 'GitHub Skills (Interactive)', url: 'https://skills.github.com', type: 'practice', estHours: 4, level: 1 },

  // HTML/CSS
  { id: 'r-hc-01', skillId: 'html-css', title: 'The Odin Project — Foundations', url: 'https://www.theodinproject.com/paths/foundations/courses/foundations', type: 'course', estHours: 25, level: 1 },
  { id: 'r-hc-02', skillId: 'html-css', title: 'CSS Flexbox & Grid — Kevin Powell', url: 'https://www.youtube.com/@KevinPowell', type: 'tutorial', estHours: 10, level: 2 },

  // JavaScript
  { id: 'r-js-01', skillId: 'javascript', title: 'JavaScript.info (Modern JS Tutorial)', url: 'https://javascript.info', type: 'tutorial', estHours: 25, level: 2 },
  { id: 'r-js-02', skillId: 'javascript', title: 'Eloquent JavaScript (Free Book)', url: 'https://eloquentjavascript.net', type: 'book', estHours: 20, level: 2 },

  // React
  { id: 'r-react-01', skillId: 'react', title: 'React Official Docs (react.dev)', url: 'https://react.dev/learn', type: 'docs', estHours: 15, level: 2 },
  { id: 'r-react-02', skillId: 'react', title: 'Full Stack Open — React (Helsinki)', url: 'https://fullstackopen.com', type: 'course', estHours: 30, level: 2 },

  // Backend/APIs
  { id: 'r-be-01', skillId: 'backend-apis', title: 'Node.js + Express Tutorial (The Odin Project)', url: 'https://www.theodinproject.com/paths/full-stack-javascript', type: 'course', estHours: 30, level: 2 },
  { id: 'r-be-02', skillId: 'backend-apis', title: 'REST API Design Best Practices', url: 'https://www.restapitutorial.com', type: 'docs', estHours: 5, level: 1 },

  // Cloud
  { id: 'r-cloud-01', skillId: 'cloud', title: 'AWS Cloud Practitioner (free tier)', url: 'https://explore.skillbuilder.aws/learn', type: 'course', estHours: 20, level: 1 },
  { id: 'r-cloud-02', skillId: 'cloud', title: 'GCP Free Tier & Qwiklabs', url: 'https://www.cloudskillsboost.google', type: 'practice', estHours: 20, level: 2 },

  // DevOps
  { id: 'r-devops-01', skillId: 'devops', title: 'Docker Getting Started Tutorial', url: 'https://docs.docker.com/get-started/', type: 'docs', estHours: 8, level: 1 },
  { id: 'r-devops-02', skillId: 'devops', title: 'Kubernetes by Example', url: 'https://kubernetesbyexample.com', type: 'tutorial', estHours: 15, level: 2 },

  // Linux/Networking
  { id: 'r-ln-01', skillId: 'linux-networking', title: 'Linux Command Line Basics (Udacity)', url: 'https://www.udacity.com/course/linux-command-line-basics--ud595', type: 'course', estHours: 10, level: 1 },
  { id: 'r-ln-02', skillId: 'linux-networking', title: 'Computer Networking — Khan Academy', url: 'https://www.khanacademy.org/computing/computers-and-internet', type: 'tutorial', estHours: 8, level: 1 },

  // Security
  { id: 'r-sec-01', skillId: 'security', title: 'TryHackMe — SOC Level 1 Path', url: 'https://tryhackme.com/paths', type: 'practice', estHours: 40, level: 1 },
  { id: 'r-sec-02', skillId: 'security', title: 'OWASP Top 10 (Official Guide)', url: 'https://owasp.org/www-project-top-ten/', type: 'docs', estHours: 5, level: 2 },

  // UI/UX
  { id: 'r-ux-01', skillId: 'ui-ux', title: 'Google UX Design Certificate (Coursera)', url: 'https://www.coursera.org/professional-certificates/google-ux-design', type: 'course', estHours: 60, level: 1 },
  { id: 'r-ux-02', skillId: 'ui-ux', title: 'Figma Tutorials (Official)', url: 'https://www.figma.com/resources/learn-design/', type: 'tutorial', estHours: 10, level: 1 },
];

export const RESOURCES_BY_SKILL: Record<string, Resource[]> = RESOURCES.reduce<Record<string, Resource[]>>((acc, r) => {
  if (!acc[r.skillId]) acc[r.skillId] = [];
  acc[r.skillId].push(r);
  return acc;
}, {});
