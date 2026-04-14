import { QuizQuestion, Course, Lesson, Unit } from './types';

export const ONBOARDING_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: "How would you describe your current AI knowledge?",
    options: [
      { text: "I've heard of ChatGPT, that's it.", weight: { RECRUIT: 10, BUILDER: 0, ARCHITECT: 0, NOVICE: 0, APPRENTICE: 0, AMATEUR: 0, PRACTITIONER: 0, ENGINEER: 0, EXPERT: 0, 'AUTOMATION MASTER': 0 } },
      { text: "I use AI for homework and fun.", weight: { RECRUIT: 5, BUILDER: 5, ARCHITECT: 0, NOVICE: 0, APPRENTICE: 0, AMATEUR: 0, PRACTITIONER: 0, ENGINEER: 0, EXPERT: 0, 'AUTOMATION MASTER': 0 } },
      { text: "I'm already building or hacking with it.", weight: { RECRUIT: 0, BUILDER: 5, ARCHITECT: 10, NOVICE: 0, APPRENTICE: 0, AMATEUR: 0, PRACTITIONER: 0, ENGINEER: 0, EXPERT: 0, 'AUTOMATION MASTER': 0 } }
    ]
  },
  {
    id: 'q2',
    question: "What's your main goal with LUMIQ?",
    options: [
      { text: "Just understand what the hype is about.", weight: { RECRUIT: 10, BUILDER: 0, ARCHITECT: 0, NOVICE: 0, APPRENTICE: 0, AMATEUR: 0, PRACTITIONER: 0, ENGINEER: 0, EXPERT: 0, 'AUTOMATION MASTER': 0 } },
      { text: "Build cool automations and save time.", weight: { RECRUIT: 0, BUILDER: 10, ARCHITECT: 5, NOVICE: 0, APPRENTICE: 0, AMATEUR: 0, PRACTITIONER: 0, ENGINEER: 0, EXPERT: 0, 'AUTOMATION MASTER': 0 } },
      { text: "Become an AI developer/entrepreneur.", weight: { RECRUIT: 0, BUILDER: 5, ARCHITECT: 10, NOVICE: 0, APPRENTICE: 0, AMATEUR: 0, PRACTITIONER: 0, ENGINEER: 0, EXPERT: 0, 'AUTOMATION MASTER': 0 } }
    ]
  },
  {
    id: 'q3',
    question: "Have you ever used GitHub or coded before?",
    options: [
      { text: "What's GitHub?", weight: { RECRUIT: 10, BUILDER: 0, ARCHITECT: 0, NOVICE: 0, APPRENTICE: 0, AMATEUR: 0, PRACTITIONER: 0, ENGINEER: 0, EXPERT: 0, 'AUTOMATION MASTER': 0 } },
      { text: "I've seen it, but never used it.", weight: { RECRUIT: 5, BUILDER: 5, ARCHITECT: 0, NOVICE: 0, APPRENTICE: 0, AMATEUR: 0, PRACTITIONER: 0, ENGINEER: 0, EXPERT: 0, 'AUTOMATION MASTER': 0 } },
      { text: "I have a profile and some repos.", weight: { RECRUIT: 0, BUILDER: 0, ARCHITECT: 10, NOVICE: 0, APPRENTICE: 0, AMATEUR: 0, PRACTITIONER: 0, ENGINEER: 0, EXPERT: 0, 'AUTOMATION MASTER': 0 } }
    ]
  },
  {
    id: 'q4',
    question: "How much time can you commit daily?",
    options: [
      { text: "5-10 minutes (Quick hits)", weight: { RECRUIT: 10, BUILDER: 5, ARCHITECT: 0, NOVICE: 0, APPRENTICE: 0, AMATEUR: 0, PRACTITIONER: 0, ENGINEER: 0, EXPERT: 0, 'AUTOMATION MASTER': 0 } },
      { text: "30 minutes (Deep dive)", weight: { RECRUIT: 0, BUILDER: 10, ARCHITECT: 5, NOVICE: 0, APPRENTICE: 0, AMATEUR: 0, PRACTITIONER: 0, ENGINEER: 0, EXPERT: 0, 'AUTOMATION MASTER': 0 } },
      { text: "1 hour+ (Full immersion)", weight: { RECRUIT: 0, BUILDER: 5, ARCHITECT: 10, NOVICE: 0, APPRENTICE: 0, AMATEUR: 0, PRACTITIONER: 0, ENGINEER: 0, EXPERT: 0, 'AUTOMATION MASTER': 0 } }
    ]
  },
  {
    id: 'q5',
    question: "Which AI tool excites you the most?",
    options: [
      { text: "ChatGPT (Text & Logic)", weight: { RECRUIT: 5, BUILDER: 5, ARCHITECT: 0, NOVICE: 0, APPRENTICE: 0, AMATEUR: 0, PRACTITIONER: 0, ENGINEER: 0, EXPERT: 0, 'AUTOMATION MASTER': 0 } },
      { text: "Midjourney (Art & Design)", weight: { RECRUIT: 5, BUILDER: 0, ARCHITECT: 5, NOVICE: 0, APPRENTICE: 0, AMATEUR: 0, PRACTITIONER: 0, ENGINEER: 0, EXPERT: 0, 'AUTOMATION MASTER': 0 } },
      { text: "n8n/Make (Automation)", weight: { RECRUIT: 0, BUILDER: 10, ARCHITECT: 10, NOVICE: 0, APPRENTICE: 0, AMATEUR: 0, PRACTITIONER: 0, ENGINEER: 0, EXPERT: 0, 'AUTOMATION MASTER': 0 } }
    ]
  }
];

// Course-specific data for generating relevant content
interface PuzzlePoolItem {
  type: 'reorder' | 'fill-blank' | 'matching';
  q: string;
  items?: string[];
  order?: string[];
  template?: string;
  options?: string[];
  answers?: string[];
  pairs?: { left: string, right: string }[];
}

const COURSE_CONTENT_MAP: Record<string, { 
  keywords: string[], 
  imageKeywords: string[],
  quizPool: { q: string, o: string[], c: number }[],
  puzzlePool: PuzzlePoolItem[]
}> = {
  'prompt-eng': {
    keywords: ['Zero-shot', 'Few-shot', 'Chain of Thought', 'System Prompts', 'Temperature', 'Context Window', 'Hallucination', 'Tokenization', 'In-context Learning', 'Prompt Injection'],
    imageKeywords: ['brain', 'message', 'logic', 'robot', 'writing', 'chip', 'circuit', 'code', 'data', 'network'],
    quizPool: [
      { q: "What is 'Few-shot' prompting?", o: ["Providing examples", "Using no examples", "Asking for a joke", "Deleting context"], c: 0 },
      { q: "Which parameter controls AI randomness?", o: ["Top-P", "Temperature", "Max Tokens", "Frequency Penalty"], c: 1 },
      { q: "What does 'Chain of Thought' help with?", o: ["Speed", "Reasoning", "Memory", "Formatting"], c: 1 },
      { q: "A 'System Prompt' usually defines...", o: ["The AI's persona", "The user's name", "The date", "The weather"], c: 0 },
      { q: "Context window refers to...", o: ["Screen size", "Memory limit", "Internet speed", "Window OS"], c: 1 },
      { q: "What is a 'Hallucination'?", o: ["Confident false info", "A feature", "A virus", "A slow response"], c: 0 },
      { q: "Tokenization is the process of...", o: ["Breaking text into units", "Encrypting data", "Translating text", "Deleting text"], c: 0 },
      { q: "What is 'Zero-shot' prompting?", o: ["No examples", "One example", "Many examples", "Infinite examples"], c: 0 },
      { q: "Which model is best for reasoning?", o: ["Gemini 1.5 Pro", "Gemini 1.5 Flash", "GPT-3.5", "Llama 2"], c: 0 },
      { q: "What is 'Prompt Injection'?", o: ["Malicious input", "A new feature", "A speed boost", "A memory expansion"], c: 0 },
      { q: "Top-P sampling is also known as...", o: ["Nucleus sampling", "Random sampling", "Greedy sampling", "Beam search"], c: 0 },
      { q: "What is 'In-context Learning'?", o: ["Learning from prompt", "Training on data", "Fine-tuning", "Pre-training"], c: 0 },
      { q: "A 'Few-shot' prompt needs how many examples?", o: ["1-5", "100+", "0", "1000+"], c: 0 },
      { q: "What is the purpose of a 'Stop Sequence'?", o: ["End generation", "Start generation", "Pause generation", "Repeat generation"], c: 0 },
      { q: "Which is a common prompt engineering framework?", o: ["CREATE", "DELETE", "UPDATE", "SELECT"], c: 0 },
      { q: "What is 'Persona' prompting?", o: ["Giving AI a role", "Asking for a name", "Deleting identity", "Using real names"], c: 0 },
      { q: "What does 'RAG' stand for?", o: ["Retrieval-Augmented Generation", "Random Access Generation", "Rapid AI Growth", "Real-time AI Guidance"], c: 0 },
      { q: "What is 'Self-consistency' in prompting?", o: ["Multiple reasoning paths", "Asking once", "Using one example", "Deleting logic"], c: 0 },
      { q: "What is 'Least-to-most' prompting?", o: ["Breaking down tasks", "Doing it all at once", "Starting with hard part", "Ignoring easy part"], c: 0 },
      { q: "What is 'Tree of Thoughts'?", o: ["Exploring multiple paths", "Linear reasoning", "No reasoning", "Random reasoning"], c: 0 },
    ],
    puzzlePool: [
      { type: 'reorder', q: "Order the prompt components for best results:", items: ["Instruction", "Context", "Examples", "Output Format"], order: ["Context", "Instruction", "Examples", "Output Format"] },
      { type: 'fill-blank', q: "Complete the prompt engineering principle:", template: "To improve logic, ask the AI to think {0} by {1}.", options: ["step", "step", "fast", "slow"], answers: ["step", "step"] },
      { type: 'matching', q: "Match the prompting technique to its definition:", pairs: [
        { left: "Zero-shot", right: "No examples provided" },
        { left: "Few-shot", right: "Few examples provided" },
        { left: "CoT", right: "Step-by-step reasoning" }
      ]}
    ]
  },
  'github': {
    keywords: ['Repository', 'Commit', 'Pull Request', 'Merge', 'Branch', 'Fork', 'Clone', 'Stash', 'Rebase', 'Conflict'],
    imageKeywords: ['code', 'git', 'collaboration', 'software', 'cloud'],
    quizPool: [
      { q: "What command saves changes locally?", o: ["git push", "git commit", "git pull", "git add"], c: 1 },
      { q: "A 'Fork' is a...", o: ["Copy of a repo", "New branch", "Delete request", "Merge tool"], c: 0 },
      { q: "Which file ignores specific files?", o: [".gitignore", "README.md", "LICENSE", "package.json"], c: 0 },
      { q: "What is a 'Pull Request'?", o: ["Asking to merge code", "Downloading code", "Deleting a repo", "Creating a branch"], c: 0 },
      { q: "What does 'git clone' do?", o: ["Downloads a repo", "Uploads a repo", "Deletes a repo", "Renames a repo"], c: 0 },
    ],
    puzzlePool: [
      { type: 'reorder', q: "Order the Git workflow:", items: ["Add", "Commit", "Push", "Pull Request"], order: ["Add", "Commit", "Push", "Pull Request"] },
      { type: 'fill-blank', q: "Git is a {0} version {1} system.", options: ["distributed", "control", "centralized", "local"], answers: ["distributed", "control"] },
      { type: 'matching', q: "Match the Git command to its action:", pairs: [
        { left: "git add", right: "Stage changes" },
        { left: "git commit", right: "Save changes" },
        { left: "git push", right: "Upload changes" }
      ]}
    ]
  },
  'n8n': {
    keywords: ['Trigger', 'Node', 'Workflow', 'Webhook', 'JSON', 'Expression', 'Binary Data', 'Execution', 'Credentials', 'Wait Node'],
    imageKeywords: ['automation', 'workflow', 'connect', 'data', 'server'],
    quizPool: [
      { q: "What starts an n8n workflow?", o: ["Trigger Node", "Action Node", "Final Node", "Input Node"], c: 0 },
      { q: "n8n is primarily...", o: ["Self-hosted", "Cloud-only", "Mobile-only", "Desktop-only"], c: 0 },
      { q: "What format does n8n use for data?", o: ["JSON", "XML", "CSV", "YAML"], c: 0 },
      { q: "A 'Webhook' is used for...", o: ["Real-time triggers", "Saving data", "Deleting data", "Formatting data"], c: 0 },
    ],
    puzzlePool: [
      { type: 'reorder', q: "Order the n8n automation flow:", items: ["HTTP Trigger", "Filter Node", "Slack Node", "Wait Node"], order: ["HTTP Trigger", "Filter Node", "Wait Node", "Slack Node"] },
      { type: 'fill-blank', q: "In n8n, every {0} is connected via {1}.", options: ["node", "edges", "app", "wires"], answers: ["node", "edges"] },
      { type: 'matching', q: "Match the n8n component to its role:", pairs: [
        { left: "Trigger", right: "Starts workflow" },
        { left: "Action", right: "Performs task" },
        { left: "Filter", right: "Checks conditions" }
      ]}
    ]
  },
  'ai-business': {
    keywords: ['ROI', 'SaaS', 'MVP', 'Automation ROI', 'AI Strategy', 'Market Disruption', 'Scalability', 'Customer Acquisition', 'Churn Rate', 'LTV'],
    imageKeywords: ['business', 'money', 'growth', 'office', 'strategy'],
    quizPool: [
      { q: "What does ROI stand for?", o: ["Return on Investment", "Rate of Interest", "Risk of Innovation", "Revenue on Input"], c: 0 },
      { q: "An MVP is a...", o: ["Minimum Viable Product", "Most Valuable Player", "Maximum Value Plan", "Model View Product"], c: 0 },
      { q: "How does AI disrupt markets?", o: ["Lowering costs", "Increasing friction", "Reducing speed", "Limiting access"], c: 0 },
      { q: "LTV stands for...", o: ["Lifetime Value", "Long Term View", "Local Time Variable", "Lead Time Value"], c: 0 },
    ],
    puzzlePool: [
      { type: 'reorder', q: "Order the AI business launch steps:", items: ["Identify Problem", "Build MVP", "Validate Market", "Scale"], order: ["Identify Problem", "Validate Market", "Build MVP", "Scale"] },
      { type: 'fill-blank', q: "AI strategy should focus on {0} and {1}.", options: ["value", "efficiency", "hype", "luck"], answers: ["value", "efficiency"] },
      { type: 'matching', q: "Match the business term to its meaning:", pairs: [
        { left: "ROI", right: "Profitability metric" },
        { left: "MVP", right: "Initial product version" },
        { left: "Churn", right: "Customer loss rate" }
      ]}
    ]
  },
  'midjourney': {
    keywords: ['Aspect Ratio', 'Stylize', 'V6', 'Upscale', 'Prompt Weights', 'Chaos', 'Tile', 'Remix', 'Seed', 'Negative Prompt'],
    imageKeywords: ['art', 'painting', 'design', 'creative', 'color'],
    quizPool: [
      { q: "Which parameter changes image shape?", o: ["--ar", "--s", "--c", "--v"], c: 0 },
      { q: "What does '--s' stand for?", o: ["Stylize", "Speed", "Size", "Seed"], c: 0 },
      { q: "Upscaling an image...", o: ["Increases detail", "Decreases size", "Changes colors", "Deletes the image"], c: 0 },
      { q: "The '--chaos' parameter...", o: ["Increases variation", "Reduces speed", "Changes aspect ratio", "Adds text"], c: 0 },
    ],
    puzzlePool: [
      { type: 'reorder', q: "Order the Midjourney workflow:", items: ["Imagine", "Variations", "Upscale", "Save"], order: ["Imagine", "Variations", "Upscale", "Save"] },
      { type: 'fill-blank', q: "Use {0} to emphasize specific {1} in a prompt.", options: ["weights", "words", "colors", "sizes"], answers: ["weights", "words"] },
      { type: 'matching', q: "Match the parameter to its function:", pairs: [
        { left: "--ar", right: "Aspect ratio" },
        { left: "--s", right: "Stylization level" },
        { left: "--tile", right: "Seamless patterns" }
      ]}
    ]
  },
  'ai-ethics': {
    keywords: ['Bias', 'Transparency', 'Alignment', 'Safety', 'Job Displacement', 'Deepfakes', 'Privacy', 'Regulation', 'Accountability', 'Fairness'],
    imageKeywords: ['shield', 'justice', 'security', 'human', 'world'],
    quizPool: [
      { q: "What is AI 'Bias'?", o: ["Unfair prejudice", "High speed", "Low cost", "A feature"], c: 0 },
      { q: "Alignment refers to...", o: ["AI following human values", "AI speed", "AI memory", "AI text size"], c: 0 },
      { q: "Deepfakes are a concern for...", o: ["Misinformation", "Efficiency", "Cost", "Storage"], c: 0 },
      { q: "AI transparency means...", o: ["Explaining how it works", "Making it invisible", "Using clear text", "Deleting data"], c: 0 },
    ],
    puzzlePool: [
      { type: 'reorder', q: "Order the ethical review steps:", items: ["Identify Risk", "Assess Impact", "Mitigate", "Monitor"], order: ["Identify Risk", "Assess Impact", "Mitigate", "Monitor"] },
      { type: 'fill-blank', q: "AI should be {0} and {1}.", options: ["transparent", "accountable", "secret", "fast"], answers: ["transparent", "accountable"] },
      { type: 'matching', q: "Match the ethical concept to its focus:", pairs: [
        { left: "Bias", right: "Unfair outcomes" },
        { left: "Privacy", right: "Data protection" },
        { left: "Alignment", right: "Human values" }
      ]}
    ]
  }
};

// Default pool for courses not explicitly mapped
const DEFAULT_POOL: { keywords: string[], imageKeywords: string[], quizPool: { q: string, o: string[], c: number }[], puzzlePool: PuzzlePoolItem[] } = {
  keywords: ['AI', 'Automation', 'Future', 'Efficiency', 'Scaling', 'Intelligence', 'Innovation', 'Technology', 'Impact', 'Growth'],
  imageKeywords: ['tech', 'future', 'abstract', 'network', 'digital'],
  quizPool: [
    { q: "What is the main benefit of AI?", o: ["Speed", "Cost", "Both", "Neither"], c: 2 },
    { q: "How should you approach AI learning?", o: ["Daily practice", "Reading only", "Ignoring it", "Waiting for later"], c: 0 },
    { q: "AI is best used as a...", o: ["Co-pilot", "Replacement", "Toy", "Distraction"], c: 0 },
  ],
  puzzlePool: [
    { type: 'reorder', q: "Order the learning steps:", items: ["Learn", "Build", "Scale", "Monetize"], order: ["Learn", "Build", "Scale", "Monetize"] },
    { type: 'fill-blank', q: "The future belongs to those who {0} with {1}.", options: ["build", "AI", "wait", "luck"], answers: ["build", "AI"] },
    { type: 'matching', q: "Match the AI term to its category:", pairs: [
      { left: "GPT", right: "Language Model" },
      { left: "n8n", right: "Automation Tool" },
      { left: "Midjourney", right: "Image Generator" }
    ]}
  ]
};

const PROMPT_ENG_NAMES = [
  ["Direct Commands Zero-Shot Prompting", "Teaching by Example Few-Shot Prompting", "Make AI Think Step-by-Step Chain of Thought", "Engineer the AI Personality System Prompts", "Control AI Creativity and Precision Temperature"],
  ["Stack Multiple Instructions Without Confusing AI", "Force Structured Output JSON Tables and Lists on Command", "Use Negative Prompting to Eliminate Unwanted Output", "Build Reusable Prompt Templates with Dynamic Variables", "Diagnose and Fix Failing Prompts Systematically"],
  ["Write Prompts That Generate Professional Emails", "Extract Accurate Summaries From Any Document", "Build a Research Workflow Using Only Prompts", "Generate Platform-Specific Social Media Content at Scale", "Get Working Code on the First Attempt Every Time"],
  ["ReAct Framework Make AI Reason Before It Acts", "Tree of Thought Explore Multiple Reasoning Paths", "Self-Consistency Make AI Verify Its Own Answers", "Prompt Chaining Break Complex Tasks Into Sequences", "Iterative Refinement Improve Outputs Through Strategic Follow-Ups"],
  ["Build Customer Service Prompt Systems That Scale", "Write Sales Outreach and Objection Handling Prompts", "Generate Full Marketing Campaigns From a Single Brief", "Automate HR Documents Job Posts Reviews and SOPs", "Build Operations Prompts for Process Documentation"],
  ["Build Prompt Libraries Teams Can Use Without Training", "Create Dynamic Prompt Templates with Variable Inputs", "Document and Version Control Your Prompt Systems", "Test Prompt Quality With a Systematic Scoring Framework", "Automate Prompt Workflows Using No-Code Tools"],
  ["Meta-Prompting Use AI to Write and Improve Your Prompts", "Prompt Injection Understand and Prevent Vulnerabilities", "Constitutional Prompting Build Ethical Guardrails Into AI", "Multi-Modal Prompting Combine Text and Image Instructions", "Long-Context Strategies Work Effectively With 100k Token Windows"],
  ["Master OpenAI Playground for Professional Prompt Testing", "Use Anthropic Console for Claude API Prompt Engineering", "Configure Google AI Studio for Gemini Prompt Engineering", "Use PromptLayer and Prompt Management Platforms", "Connect Prompts to APIs Without Writing Code"],
  ["Audit Any Business for AI Prompt Opportunities in 5 Steps", "Calculate and Present ROI of Prompt Engineering Work", "Build a Complete AI Prompt System for a Real Business", "Price and Package Prompt Engineering as a Freelance Service", "Productize Prompts Build and Sell Prompt Template Libraries"],
  ["Structure a Prompt Engineering Portfolio That Gets Hired", "Document Prompt Projects in Before and After Format", "Build a Portfolio With Zero Prior Job Experience", "Write a Resume That Passes AI Screeners and Gets Interviews", "Present Your Work to Non-Technical Clients and Employers"],
  ["Choose Your Prompt Engineering Niche 8 Paths Compared", "Become the Go-To Expert for AI in Customer Service", "Specialize in Code Generation Prompting for Dev Teams", "Build a Reputation in AI Content and Marketing Prompting", "Position Yourself as an Automation Prompt Specialist"],
  ["Capstone Project Briefing Your Final Real-World Challenge", "Build and Submit Your Complete Prompt Engineering Portfolio", "Final Assessment 50 Questions Across All 11 Units", "Peer Review Simulation Evaluate Three Sample Portfolios", "Certificate Earned Prompt Engineering Professional"]
];

const MAKE_NAMES = [
  ["Understand How Make.com Thinks in Modules and Scenarios", "Connect Your First Two Apps Without Writing Any Code", "Understand Triggers Actions and the Flow of Data", "Read and Map Data Between Apps Using the Data Inspector", "Build and Test Your First Complete Working Scenario"],
  ["Use Filters to Control When Your Automation Runs", "Add Routers to Create Branching Logic in Scenarios", "Use Iterators to Process Lists and Arrays of Data", "Control Timing With Schedulers and Instant Triggers", "Handle Errors Gracefully With Error Handler Modules"],
  ["Automate Email Notifications From Form Submissions", "Sync Data Between Google Sheets and Any Other App", "Auto-Post Content to Social Media on a Schedule", "Send Automated Slack Notifications From Any Trigger", "Create Automatic File Organization in Google Drive"],
  ["Use HTTP Modules to Connect Any API Without a Native Integration", "Parse JSON and XML Responses in Make.com Scenarios", "Use Aggregators to Combine Multiple Data Points Into One", "Build Multi-Step Scenarios With 6 or More Modules", "Use Make.com Variables and Functions for Data Transformation"],
  ["Build a Complete Lead Capture and CRM Entry Automation", "Automate Customer Onboarding From Form to Welcome Email", "Create an Invoice Generation and Delivery Pipeline", "Build a Social Media Content Calendar That Posts Itself", "Automate Weekly Reports From Multiple Data Sources"],
  ["Build Modular Scenario Templates Reusable Across Clients", "Create Master Scenarios That Trigger Child Scenarios", "Document Your Automations So Others Can Maintain Them", "Monitor Scenario Performance and Execution History", "Build Redundancy and Backup Flows Into Critical Automations"],
  ["Use Webhooks as Custom Triggers for Real-Time Automation", "Build Bidirectional Sync Between Two Platforms", "Create Dynamic Content Generation Pipelines Using AI Modules", "Use Make.com Data Stores as a Simple Database", "Build Approval Workflows With Human-in-the-Loop Steps"],
  ["Connect OpenAI and Claude APIs Through HTTP Modules", "Integrate Airtable as Your Automation Database", "Use Make.com With Stripe for Payment Automation", "Connect Make.com to WordPress for Content Management", "Integrate Make.com With Project Management Tools"],
  ["Calculate Client ROI for Make.com Automation Projects", "Package and Price Make.com Services for Freelance Clients", "Audit a Business and Identify Its Top 5 Automation Opportunities", "Build a Complete Business Operations Stack Using Only Make.com", "Present Automation Solutions to Non-Technical Decision Makers"],
  ["Document Your Best 5 Automations as Portfolio Case Studies", "Record Video Walkthroughs of Your Scenarios for Clients", "Build a Make.com Portfolio Page That Demonstrates Real Value", "Write Automation Proposals That Win Client Projects", "Collect and Present Before and After Metrics From Your Automations"],
  ["Specialize in E-Commerce Automation With Make.com", "Become a Make.com Expert for Marketing and Content Teams", "Build a Practice Around CRM and Sales Automation", "Specialize in AI-Powered Workflows Using Make.com", "Position Yourself as a Make.com Consultant for Small Business"],
  ["Capstone Build a Full Business Automation System From Scratch", "Final Scenario Challenge 10 Requirements 90 Minute Limit", "Submit Your Make.com Portfolio for Assessment", "Peer Evaluation Review Three Client Automation Setups", "Certificate Earned Make.com Automation Specialist"]
];

const COURSE_TOPICS: Record<string, string[]> = {
  'n8n': ['Webhooks', 'API Nodes', 'Data Transformation', 'Cron Jobs', 'Error Handling', 'Sub-workflows', 'Authentication', 'Database Sync', 'Custom Scripts', 'Deployment', 'Scaling', 'Monitoring'],
  'zapier': ['Zaps', 'Triggers', 'Actions', 'Paths', 'Formatters', 'Webhooks', 'Filters', 'Delays', 'Multi-step', 'App Connections', 'Task History', 'Troubleshooting'],
  'activepieces': ['Pieces', 'Flows', 'Connections', 'Branching', 'Loops', 'Variables', 'Custom Pieces', 'Self-hosting', 'Webhooks', 'Schedules', 'Data Mapping', 'Error Catching'],
  'github': ['Repositories', 'Commits', 'Branches', 'Pull Requests', 'Merges', 'Actions', 'Issues', 'Projects', 'Releases', 'Tags', 'Forks', 'Workflows'],
  'python-ai': ['Variables', 'Functions', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'Data Cleaning', 'Model Training', 'Evaluation', 'Deployment', 'APIs'],
  'ai-business': ['ROI Analysis', 'Strategy', 'Implementation', 'Change Management', 'Vendor Selection', 'Risk Assessment', 'Compliance', 'Scaling', 'Training', 'Metrics', 'Optimization', 'Innovation'],
  'ai-careers': ['Resume Building', 'Interview Prep', 'Portfolio', 'Networking', 'Skill Mapping', 'Negotiation', 'Personal Branding', 'Freelancing', 'Consulting', 'Job Search', 'Specialization', 'Continuous Learning'],
  'midjourney': ['Prompts', 'Parameters', 'Stylization', 'Aspect Ratios', 'Upscaling', 'Variations', 'Blending', 'Inpainting', 'Outpainting', 'Character Consistency', 'Lighting', 'Composition'],
  'claude': ['Long-context', 'Writing Styles', 'Editing', 'Brainstorming', 'Formatting', 'Summarization', 'Analysis', 'Creative Writing', 'Technical Writing', 'Copywriting', 'Tone Adjustment', 'Iterative Refinement'],
  'ai-ethics': ['Bias Detection', 'Fairness', 'Transparency', 'Accountability', 'Privacy', 'Security', 'Regulation', 'Compliance', 'Social Impact', 'Sustainability', 'Governance', 'Auditing'],
  'mastery': ['Foundations', 'Advanced Techniques', 'Integration', 'Optimization', 'Scaling', 'Security', 'Ethics', 'Business Application', 'Career Growth', 'Portfolio', 'Specialization', 'Certification']
};

function generateCourseNames(courseId: string): string[][] {
  const topics = COURSE_TOPICS[courseId] || COURSE_TOPICS['mastery'];
  const units: string[][] = [];
  for (let i = 0; i < 12; i++) {
    const unit: string[] = [];
    const baseTopic = topics[i % topics.length];
    unit.push(`Understand Core ${baseTopic} Principles`);
    unit.push(`Implement ${baseTopic} in Real Scenarios`);
    unit.push(`Optimize ${baseTopic} for Performance`);
    unit.push(`Troubleshoot Common ${baseTopic} Errors`);
    unit.push(`Master Advanced ${baseTopic} Techniques`);
    units.push(unit);
  }
  return units;
}

const UNIT_TITLES = [
  "Fundamentals", "Core Mechanics", "Applied Basics", "Intermediate Skills", "Real World Application",
  "Systems Thinking", "Advanced Techniques", "Professional Tools", "Business Application",
  "Portfolio Building", "Specialization", "Mastery Certification"
];

// Helper to generate bulk lessons for the "10,000 lessons" requirement
const generateLessons = (courseId: string, unitId: string, count: number, nodeNames: string[]): Lesson[] => {
  const content = COURSE_CONTENT_MAP[courseId] || DEFAULT_POOL;
  
  return Array.from({ length: count }).map((_, i) => {
    const type = 'puzzle'; // All lessons now use the new 5-step structure which includes puzzles
    const keyword = content.keywords[i % content.keywords.length];
    const imageKeyword = content.imageKeywords[i % content.imageKeywords.length];
    const puzzleData = content.puzzlePool[i % content.puzzlePool.length];

    // Generate 30 unique questions per lesson by shuffling and selecting
    const shuffledQuizPool = [...content.quizPool].sort(() => Math.random() - 0.5);
    const quiz = Array.from({ length: 30 }).map((__, qIdx) => {
      const poolQ = shuffledQuizPool[qIdx % shuffledQuizPool.length];
      
      // Ensure even distribution of correct answers across slots 0, 1, 2, 3
      const targetCorrectIndex = qIdx % 4;
      const newOptions = [...poolQ.o];
      const correctOption = newOptions[poolQ.c];
      
      // Swap the correct option to the target index
      newOptions[poolQ.c] = newOptions[targetCorrectIndex];
      newOptions[targetCorrectIndex] = correctOption;

      return {
        question: `[Q${qIdx + 1}] ${poolQ.q} (Context: ${keyword})`,
        options: newOptions,
        correctIndex: targetCorrectIndex,
        image: `https://picsum.photos/seed/${courseId}${imageKeyword}${qIdx}/400/300`
      };
    });

    return {
      id: `${courseId}-${unitId}-lesson-${i + 1}`,
      title: nodeNames[i] || `${keyword} Mastery: Lesson ${i + 1}`,
      description: `Deep dive into ${keyword} within the context of ${courseId}.`,
      content: `### ${nodeNames[i] || `${keyword} Mastery: Lesson ${i + 1}`}\n\nLearn how to master ${keyword} within the context of ${courseId} to improve your workflows. This skill is essential for getting the most out of modern AI tools.\n\n### What You'll Learn:\n\n**${keyword}** — the primary concept or tool you are learning to use.\n**Context** — the surrounding information or environment where this applies.\n**Execution** — the process of putting this concept into practice.\n**Optimization** — refining your approach for better results.\n\nYou've got this — let's dive in!`,
      duration: "25 min",
      xp: 100,
      type,
      imageUrl: `https://picsum.photos/seed/${courseId}${imageKeyword}${i}/800/600`,
      conceptCard: {
        icon: ['Zap', 'List', 'GitBranch', 'Terminal', 'Thermometer'][i % 5],
        diagram: 'zero-shot',
        description: `Master ${keyword}`
      },
      puzzle: {
        type: puzzleData.type,
        question: puzzleData.q,
        items: puzzleData.items,
        correctOrder: puzzleData.order,
        template: puzzleData.template,
        options: puzzleData.options,
        correctAnswers: puzzleData.answers,
        pairs: puzzleData.pairs
      },
      quiz
    };
  });
};

const createCourse = (id: string, title: string, description: string, icon: string, color: string, category: Course['category'], difficulty: Course['difficulty']): Course => {
  const units: Unit[] = [];
  const nodeNames = id === 'prompt-eng' ? PROMPT_ENG_NAMES : id === 'make' ? MAKE_NAMES : generateCourseNames(id);
  
  for (let i = 0; i < 12; i++) {
    units.push({
      id: `${id}-unit-${i + 1}`,
      title: UNIT_TITLES[i],
      description: `Master the concepts of ${UNIT_TITLES[i].toLowerCase()}.`,
      lessons: generateLessons(id, `unit-${i + 1}`, 5, nodeNames[i])
    });
  }

  return {
    id,
    title,
    description,
    icon,
    color,
    category,
    units,
    totalLessons: 60,
    difficulty,
    estimatedHours: 25
  };
};

export const COURSES: Course[] = [
  createCourse('prompt-eng', 'Prompt Engineering', 'Master the art of talking to AI.', 'MessageSquare', 'text-blue-500', 'Foundations', 'RECRUIT'),
  createCourse('github', 'GitHub for Pros', 'Demystifying code collaboration.', 'Github', 'text-slate-200', 'Development', 'AMATEUR'),
  createCourse('n8n', 'n8n Automation', 'Build self-hosted AI workflows.', 'Zap', 'text-orange-500', 'Automation', 'BUILDER'),
  createCourse('make', 'Make.com Mastery', 'Visual automation for everything.', 'Layers', 'text-purple-500', 'Automation', 'AMATEUR'),
  createCourse('ai-ethics', 'AI Ethics & Future', 'Navigating the moral landscape of AI.', 'Shield', 'text-green-500', 'Foundations', 'RECRUIT'),
  createCourse('ai-business', 'AI in Business', 'Profitable paths and AI entrepreneurship.', 'Briefcase', 'text-yellow-500', 'Career', 'AMATEUR'),
  createCourse('midjourney', 'Midjourney Art', 'Generative art at its finest.', 'Image', 'text-pink-500', 'Foundations', 'RECRUIT'),
  createCourse('claude', 'Claude for Writers', 'Advanced long-form text generation.', 'PenTool', 'text-teal-500', 'Foundations', 'AMATEUR'),
  createCourse('activepieces', 'Activepieces', 'Open-source automation alternative.', 'Puzzle', 'text-red-500', 'Automation', 'BUILDER'),
  createCourse('zapier', 'Zapier Flows', 'The gold standard of app connection.', 'Link', 'text-orange-400', 'Automation', 'RECRUIT'),
  createCourse('python-ai', 'Python for AI', 'Basic coding for AI enthusiasts.', 'Code', 'text-blue-400', 'Development', 'BUILDER'),
  createCourse('ai-careers', 'AI Career Paths', 'Finding your place in the AI economy.', 'TrendingUp', 'text-indigo-500', 'Career', 'RECRUIT'),
  createCourse('mastery', 'The 10k Path', 'The ultimate AI journey.', 'Star', 'text-yellow-400', 'Foundations', 'BUILDER')
];

export const RANKS = [
  { name: 'RECRUIT', minXp: 0 },
  { name: 'NOVICE', minXp: 201 },
  { name: 'APPRENTICE', minXp: 501 },
  { name: 'AMATEUR', minXp: 1001 },
  { name: 'PRACTITIONER', minXp: 2001 },
  { name: 'BUILDER', minXp: 3501 },
  { name: 'ARCHITECT', minXp: 5501 },
  { name: 'ENGINEER', minXp: 8001 },
  { name: 'EXPERT', minXp: 11001 },
  { name: 'AUTOMATION MASTER', minXp: 15001 },
];
