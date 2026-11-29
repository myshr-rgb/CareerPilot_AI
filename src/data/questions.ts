// ============================================================
// CareerPilot AI — Assessment Question Bank
// Hand-written, tagged by skillId
// ============================================================
import type { Question } from '../types';

export const QUESTIONS: Question[] = [
  // ----- Python -----
  {
    id: 'py-01', skillId: 'python', difficulty: 1,
    prompt: 'Which of the following is the correct way to create a list in Python?',
    options: ['list = (1, 2, 3)', 'list = [1, 2, 3]', 'list = {1, 2, 3}', 'list = <1, 2, 3>'],
    correctIndex: 1,
    explanation: 'Square brackets [] create a list in Python. Parentheses () create a tuple, curly braces {} create a set or dict.',
  },
  {
    id: 'py-02', skillId: 'python', difficulty: 2,
    prompt: 'What is the output of `[x**2 for x in range(4)]`?',
    options: ['[1, 4, 9, 16]', '[0, 1, 4, 9]', '[0, 1, 2, 3]', '[1, 2, 3, 4]'],
    correctIndex: 1,
    explanation: 'range(4) gives 0,1,2,3. Squaring each: 0,1,4,9.',
  },
  {
    id: 'py-03', skillId: 'python', difficulty: 2,
    prompt: 'Which keyword is used to define a generator function in Python?',
    options: ['return', 'yield', 'generate', 'async'],
    correctIndex: 1,
    explanation: '`yield` turns a function into a generator, which produces values lazily.',
  },
  {
    id: 'py-04', skillId: 'python', difficulty: 3,
    prompt: 'What does `*args` do in a function definition?',
    options: [
      'Passes keyword arguments as a dict',
      'Collects extra positional arguments into a tuple',
      'Unpacks a list into positional args',
      'Declares a pointer variable',
    ],
    correctIndex: 1,
    explanation: '`*args` collects any number of positional arguments into a tuple named `args`.',
  },

  // ----- SQL -----
  {
    id: 'sql-01', skillId: 'sql', difficulty: 1,
    prompt: 'Which SQL clause filters rows AFTER grouping?',
    options: ['WHERE', 'HAVING', 'FILTER', 'GROUP BY'],
    correctIndex: 1,
    explanation: 'HAVING filters rows after GROUP BY is applied. WHERE filters before grouping.',
  },
  {
    id: 'sql-02', skillId: 'sql', difficulty: 2,
    prompt: 'What type of JOIN returns all rows from the left table even if there is no match in the right table?',
    options: ['INNER JOIN', 'RIGHT JOIN', 'LEFT JOIN', 'FULL JOIN'],
    correctIndex: 2,
    explanation: 'LEFT JOIN returns all rows from the left table and matched rows from the right; unmatched right columns are NULL.',
  },
  {
    id: 'sql-03', skillId: 'sql', difficulty: 2,
    prompt: 'Which constraint ensures that all values in a column are distinct and cannot be NULL?',
    options: ['UNIQUE', 'CHECK', 'PRIMARY KEY', 'FOREIGN KEY'],
    correctIndex: 2,
    explanation: 'PRIMARY KEY uniquely identifies each record in a table, requiring both uniqueness and NOT NULL constraints.',
  },

  // ----- Math & Stats -----
  {
    id: 'ms-01', skillId: 'math-stats', difficulty: 2,
    prompt: 'Which measure of central tendency is least affected by outliers?',
    options: ['Mean', 'Median', 'Mode', 'Variance'],
    correctIndex: 1,
    explanation: 'Median is robust to outliers because it uses rank ordering rather than actual values.',
  },
  {
    id: 'ms-02', skillId: 'math-stats', difficulty: 2,
    prompt: 'What does a p-value of 0.03 indicate at a significance level of 0.05?',
    options: [
      'Fail to reject the null hypothesis',
      'Reject the null hypothesis',
      'The result is 97% accurate',
      'The effect size is large',
    ],
    correctIndex: 1,
    explanation: 'p=0.03 < α=0.05, so we reject the null hypothesis. p-value is NOT accuracy or effect size.',
  },

  // ----- Machine Learning -----
  {
    id: 'ml-01', skillId: 'ml', difficulty: 2,
    prompt: 'Which algorithm is best suited for a binary classification task with linearly separable data?',
    options: ['K-Means', 'Linear Regression', 'Logistic Regression', 'PCA'],
    correctIndex: 2,
    explanation: 'Logistic Regression is designed for binary classification. K-Means is clustering, Linear Regression predicts continuous values, PCA is dimensionality reduction.',
  },
  {
    id: 'ml-02', skillId: 'ml', difficulty: 2,
    prompt: 'What does "overfitting" mean in a machine learning model?',
    options: [
      'The model is too simple to capture patterns',
      'The model performs well on training data but poorly on unseen data',
      'The model has too few parameters',
      'The model uses too little training data',
    ],
    correctIndex: 1,
    explanation: 'Overfitting = the model memorizes training data (low train error) but fails to generalise (high test error).',
  },
  {
    id: 'ml-03', skillId: 'ml', difficulty: 3,
    prompt: 'In a Random Forest, what technique reduces variance compared to a single Decision Tree?',
    options: ['Boosting', 'Bagging with feature sampling', 'Dropout', 'L2 Regularisation'],
    correctIndex: 1,
    explanation: 'Random Forest uses Bagging (bootstrap aggregation) + random feature subsets per split, which decorrelates trees and reduces variance.',
  },
  {
    id: 'ml-04', skillId: 'ml', difficulty: 3,
    prompt: 'Which metric is most appropriate when classes are severely imbalanced (1% positive, 99% negative)?',
    options: ['Accuracy', 'Precision-Recall AUC', 'R² Score', 'Mean Squared Error'],
    correctIndex: 1,
    explanation: 'With imbalanced data, accuracy is misleading (99% by always predicting negative). Precision-Recall AUC focuses on the minority class performance.',
  },

  // ----- Deep Learning -----
  {
    id: 'dl-01', skillId: 'deep-learning', difficulty: 2,
    prompt: 'What is the purpose of the ReLU activation function?',
    options: [
      'Squashes output to [0, 1] for probabilities',
      'Introduces non-linearity while avoiding vanishing gradients for positive inputs',
      'Normalises the output to zero mean',
      'Prevents gradient explosion by clipping values',
    ],
    correctIndex: 1,
    explanation: 'ReLU(x) = max(0, x) is non-linear and has a constant gradient of 1 for positive values, mitigating vanishing gradients vs sigmoid/tanh.',
  },
  {
    id: 'dl-02', skillId: 'deep-learning', difficulty: 3,
    prompt: 'In a Transformer model, what does "attention" compute?',
    options: [
      'The pixel importance in an image',
      'A weighted sum of values based on query-key similarity scores',
      'The gradient magnitude for each weight',
      'A convolution over sequential tokens',
    ],
    correctIndex: 1,
    explanation: 'Attention computes Softmax(QKᵀ/√d_k)·V — a weighted sum of values where weights come from query-key dot products.',
  },

  // ----- Data Visualisation -----
  {
    id: 'dv-01', skillId: 'data-viz', difficulty: 1,
    prompt: 'Which chart type is best for showing a trend over continuous time?',
    options: ['Pie Chart', 'Scatter Plot', 'Line Chart', 'Histogram'],
    correctIndex: 2,
    explanation: 'Line charts connect data points over a continuous time axis, making trends immediately visible.',
  },
  {
    id: 'dv-02', skillId: 'data-viz', difficulty: 2,
    prompt: 'What visual variable is most effective for encoding quantitative data accurately for human perception?',
    options: ['Position along a common scale', 'Color saturation', 'Area / Size', 'Curvature'],
    correctIndex: 0,
    explanation: 'According to Cleveland & McGill\'s perceptual hierarchy, position along a common scale is the most accurate encoding for humans.',
  },

  // ----- DSA -----
  {
    id: 'dsa-01', skillId: 'dsa', difficulty: 2,
    prompt: 'What is the time complexity of binary search on a sorted array of n elements?',
    options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'],
    correctIndex: 2,
    explanation: 'Binary search halves the search space each iteration → O(log n).',
  },
  {
    id: 'dsa-02', skillId: 'dsa', difficulty: 3,
    prompt: 'Which data structure supports O(1) average-case insert, delete, and lookup?',
    options: ['Sorted array', 'Binary search tree', 'Hash table', 'Min-heap'],
    correctIndex: 2,
    explanation: 'Hash tables achieve O(1) average for all three operations via hashing; worst case is O(n) on collisions.',
  },

  // ----- Git -----
  {
    id: 'git-01', skillId: 'git', difficulty: 1,
    prompt: 'Which git command creates a new branch and switches to it in one step?',
    options: ['git branch new-feature', 'git checkout -b new-feature', 'git switch --new new-feature', 'Both B and C'],
    correctIndex: 3,
    explanation: '`git checkout -b` and `git switch -c` (or `--new`) both create + switch to a new branch.',
  },

  // ----- HTML/CSS -----
  {
    id: 'hc-01', skillId: 'html-css', difficulty: 1,
    prompt: 'Which CSS property controls the space inside an element, between content and border?',
    options: ['margin', 'padding', 'spacing', 'gap'],
    correctIndex: 1,
    explanation: 'Padding is the space inside the border. Margin is outside. Gap is for flex/grid containers.',
  },
  {
    id: 'hc-02', skillId: 'html-css', difficulty: 2,
    prompt: 'Which HTML element is the correct semantic container for the main navigation links?',
    options: ['<div>', '<section>', '<nav>', '<aside>'],
    correctIndex: 2,
    explanation: '<nav> is the semantic element for navigation links, aiding accessibility and SEO.',
  },

  // ----- JavaScript -----
  {
    id: 'js-01', skillId: 'javascript', difficulty: 2,
    prompt: 'What does `Array.prototype.reduce()` return by default if no initial value is provided and the array has one element?',
    options: ['undefined', 'null', 'The single element itself', '0'],
    correctIndex: 2,
    explanation: 'If the array has one element and no initialValue, reduce() returns that element without calling the callback.',
  },
  {
    id: 'js-02', skillId: 'javascript', difficulty: 2,
    prompt: 'What is the output of `typeof null` in JavaScript?',
    options: ['"null"', '"undefined"', '"object"', '"boolean"'],
    correctIndex: 2,
    explanation: '`typeof null === "object"` is a historic JavaScript bug that is preserved for backwards compatibility.',
  },

  // ----- React -----
  {
    id: 'react-01', skillId: 'react', difficulty: 2,
    prompt: 'Which React hook should you use to perform side effects (e.g., fetch data) in a functional component?',
    options: ['useState', 'useEffect', 'useMemo', 'useRef'],
    correctIndex: 1,
    explanation: 'useEffect is the hook for side effects: data fetching, subscriptions, manually changing the DOM.',
  },
  {
    id: 'react-02', skillId: 'react', difficulty: 2,
    prompt: 'Why should you provide a stable `key` prop when rendering a dynamic list in React?',
    options: [
      'It applies CSS styling to list items',
      'It helps React identify which items have changed, been added, or been removed during reconciliation',
      'It binds event listeners automatically',
      'It renders items directly into the shadow DOM',
    ],
    correctIndex: 1,
    explanation: 'Keys allow React\'s virtual DOM diffing algorithm to match elements between renders, preventing expensive unmounting and visual state bugs.',
  },

  // ----- Backend & APIs -----
  {
    id: 'be-01', skillId: 'backend-apis', difficulty: 2,
    prompt: 'Which HTTP status code signifies that a resource was successfully created on the server?',
    options: ['200 OK', '201 Created', '204 No Content', '301 Moved Permanently'],
    correctIndex: 1,
    explanation: 'HTTP 201 Created is the standard response when an action results in the creation of a new resource.',
  },
  {
    id: 'be-02', skillId: 'backend-apis', difficulty: 2,
    prompt: 'What does idempotent mean in the context of RESTful HTTP methods?',
    options: [
      'The method executes in zero milliseconds',
      'Making multiple identical requests produces the same server state as a single request',
      'The method only allows read-only operations',
      'The response is automatically cached by the browser',
    ],
    correctIndex: 1,
    explanation: 'An idempotent HTTP method (like GET, PUT, DELETE) produces the same effect on the server regardless of whether it is called once or ten times.',
  },

  // ----- Cloud -----
  {
    id: 'cloud-01', skillId: 'cloud', difficulty: 2,
    prompt: 'Which AWS service is used to run containers without managing servers?',
    options: ['EC2', 'ECS Fargate', 'RDS', 'S3'],
    correctIndex: 1,
    explanation: 'AWS Fargate is a serverless compute engine for containers that removes the need to manage EC2 instances.',
  },
  {
    id: 'cloud-02', skillId: 'cloud', difficulty: 2,
    prompt: 'What is the primary benefit of deploying applications across multiple Availability Zones (Multi-AZ)?',
    options: [
      'Lower compute pricing per hour',
      'High availability and fault tolerance against data center outages',
      'Faster code compilation times',
      'Automatic container dockerization',
    ],
    correctIndex: 1,
    explanation: 'Multi-AZ deployments ensure that if one physical data center suffers a failure, traffic can seamlessly fail over to an alternate AZ.',
  },

  // ----- DevOps -----
  {
    id: 'devops-01', skillId: 'devops', difficulty: 2,
    prompt: 'What is the key difference between Continuous Delivery and Continuous Deployment?',
    options: [
      'Continuous Delivery requires manual approval before deploying to production, whereas Continuous Deployment releases automatically',
      'Continuous Delivery only runs unit tests, whereas Continuous Deployment compiles binaries',
      'Continuous Delivery is for frontend, Deployment is for backend',
      'There is no difference; they are synonyms',
    ],
    correctIndex: 0,
    explanation: 'Continuous Delivery keeps code in a deployable state with manual sign-off for release; Continuous Deployment automates production release without human gates.',
  },
  {
    id: 'devops-02', skillId: 'devops', difficulty: 2,
    prompt: 'In Docker, what is a multi-stage build primarily used for?',
    options: [
      'Running multiple Docker daemons simultaneously',
      'Creating lightweight production images by separating build tools from the final runtime',
      'Deploying containers to multiple cloud providers at once',
      'Speeding up internet bandwidth',
    ],
    correctIndex: 1,
    explanation: 'Multi-stage builds allow compiling in an environment with full build tools, then copying only the resulting artifacts into a tiny production runtime image.',
  },

  // ----- Linux & Networking -----
  {
    id: 'ln-01', skillId: 'linux-networking', difficulty: 2,
    prompt: 'Which command displays active network connections, routing tables, and interface statistics in Linux?',
    options: ['netstat / ss', 'top', 'chmod', 'grep'],
    correctIndex: 0,
    explanation: '`ss` (and historically `netstat`) inspects sockets, listening ports, and TCP/UDP connections in Linux.',
  },
  {
    id: 'ln-02', skillId: 'linux-networking', difficulty: 2,
    prompt: 'What is the default port used by HTTPS encrypted communication?',
    options: ['80', '22', '443', '8080'],
    correctIndex: 2,
    explanation: 'Port 443 is the standard port for HTTPS (TLS/SSL). Port 80 is HTTP, 22 is SSH.',
  },

  // ----- Security -----
  {
    id: 'sec-01', skillId: 'security', difficulty: 2,
    prompt: 'Which attack injects malicious SQL into a query to manipulate a database?',
    options: ['XSS', 'CSRF', 'SQL Injection', 'Buffer Overflow'],
    correctIndex: 2,
    explanation: 'SQL Injection inserts malicious SQL into an input field, manipulating the database query.',
  },
  {
    id: 'sec-02', skillId: 'security', difficulty: 2,
    prompt: 'What security mechanism protects web applications against Cross-Site Request Forgery (CSRF)?',
    options: [
      'Anti-CSRF synchronizer tokens and SameSite cookies',
      'Disabling HTTPS encryption',
      'Storing passwords in plaintext in localStorage',
      'Removing all API authentication headers',
    ],
    correctIndex: 0,
    explanation: 'CSRF protection relies on unique, unpredictable anti-CSRF tokens validating user intent and SameSite cookie policies preventing unauthorized cross-site requests.',
  },

  // ----- UI/UX -----
  {
    id: 'ux-01', skillId: 'ui-ux', difficulty: 1,
    prompt: 'What is the purpose of a wireframe in UX design?',
    options: [
      'To apply final colors and typography',
      'To create a low-fidelity layout showing structure without visual styling',
      'To write frontend code for the design',
      'To conduct user interviews',
    ],
    correctIndex: 1,
    explanation: 'Wireframes are low-fidelity blueprints showing layout and content hierarchy without final visual design.',
  },
  {
    id: 'ux-02', skillId: 'ui-ux', difficulty: 2,
    prompt: 'According to Hick\'s Law, what happens to decision time as the number of choices increases?',
    options: [
      'Decision time decreases exponentially',
      'Decision time increases logarithmically with the number of alternatives',
      'Decision time remains completely constant',
      'Users immediately abandon the interface',
    ],
    correctIndex: 1,
    explanation: 'Hick\'s Law states that the time taken to make a decision increases logarithmically as the number and complexity of choices increase.',
  },
  {
    id: 'ux-03', skillId: 'ui-ux', difficulty: 2,
    prompt: 'What is the minimum WCAG AA contrast ratio required for standard body text against its background?',
    options: ['3:1', '4.5:1', '7:1', '10:1'],
    correctIndex: 1,
    explanation: 'WCAG 2.1 Level AA requires a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text.',
  },
  {
    id: 'ux-04', skillId: 'ui-ux', difficulty: 2,
    prompt: 'What does "affordance" mean in product design?',
    options: [
      'How expensive the software license is',
      'The perceived and actual properties of an object that suggest how it can be used',
      'The screen refresh rate',
      'The maximum number of fonts allowed',
    ],
    correctIndex: 1,
    explanation: 'An affordance is a clue about how an object should be used (e.g., a button with a raised appearance affording clicking).',
  },
];

export const QUESTION_MAP = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));

export function getQuestionsForCareer(careerId: string): Question[] {
  // Career → relevant skill ids (first 4 weighted skills)
  const careerSkillMap: Record<string, string[]> = {
    'ai-ml-engineer': ['python', 'ml', 'deep-learning', 'math-stats'],
    'data-scientist': ['python', 'ml', 'math-stats', 'sql'],
    'data-analyst': ['sql', 'math-stats', 'data-viz', 'python'],
    'full-stack-developer': ['javascript', 'react', 'html-css', 'backend-apis', 'sql', 'git', 'dsa'],
    'cloud-engineer': ['cloud', 'linux-networking', 'devops', 'python'],
    'devops-engineer': ['devops', 'linux-networking', 'cloud', 'git', 'python'],
    'cybersecurity-analyst': ['security', 'linux-networking', 'python', 'sql'],
    'ux-designer': ['ui-ux', 'html-css', 'javascript', 'data-viz'],
  };
  const skillIds = careerSkillMap[careerId] ?? ['python', 'sql', 'ml', 'math-stats'];
  const pool = QUESTIONS.filter(q => skillIds.includes(q.skillId));
  // shuffle + pick 10
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 10);
}
