export type LearningResourceType = 'video' | 'playlist';

export type LearningResourceLevel = 'beginner' | 'intermediate' | 'advanced';

type LearningResourceDetails = {
  name: string;
  key: string;
  channel: string;
  author?: string;
  description?: string;
  level?: LearningResourceLevel;
  language?: string;
  thumbnailUrl?: string;
};

export type LearningResource = LearningResourceDetails &
  (
    | { type: 'video'; videoId: string }
    | { type: 'playlist'; playlistId: string }
  );

export type LearningResourceCategory = {
  name: string;
  key: string;
  resources: LearningResource[];
};

export const LEARNING_RESOURCES: readonly LearningResourceCategory[] = [
  {
    name: 'Computer Networking',
    key: 'computer-networking',
    resources: [
      {
        name: 'Computer Networking Full Course - OSI Model Deep Dive with Real Life Examples',
        key: 'computer-networking-full-course',
        channel: 'KunalKushwaha',
        type: 'video',
        videoId: 'IPvYjXCsTg8',
        level: 'beginner',
        description:
          'This is a full course on computer networking that covers the OSI model in depth with real-life examples.',
        author: 'Kunal Kushwaha',
        language: 'English',
        thumbnailUrl: 'https://i.ytimg.com/vi/IPvYjXCsTg8/hqdefault.jpg',
      },
    ],
  },
  {
    name: 'Machine Learning and NLP',
    key: 'machine-learning-and-nlp',
    resources: [
      {
        name: 'Dhis 9 Machine Learning Projects | Af-Soomaali Koorso Dhameystiran',
        key: 'dhis-9-machine-learning-projects',
        type: 'video',
        videoId: 'Has3_C-tVP0',
        channel: 'somastllc',
        author: 'Somast LLC',
        description:
          'Dhis 9 Machine Learning Projects | Af-Soomaali Koorso Dhameystiran',
        level: 'beginner',
        language: 'Somali',
        thumbnailUrl: 'https://i.ytimg.com/vi/Has3_C-tVP0/hqdefault.jpg',
      },
      {
        name: 'NLP For Machine Learning Full Course | Af Soomaali',
        key: 'nlp-for-machine-learning-full-course',
        channel: 'somastllc',
        type: 'video',
        videoId: '0b2TqAnh9jU',
        level: 'advanced',
        description: 'NLP For Machine Learning Full Course | Af Soomaali',
        author: 'Somast LLC',
        language: 'Somali',
        thumbnailUrl: 'https://i.ytimg.com/vi/0b2TqAnh9jU/hqdefault.jpg',
      },
    ],
  },
  {
    name: 'AI Engineering',
    key: 'ai-engineering',
    resources: [
      {
        name: 'AI Engineering Full Course - Learn AI Engineering Concepts, Tools, and Techniques',
        key: 'ai-engineering-full-course',
        type: 'playlist',
        playlistId: 'PLYA5eF5BJrUg',
        channel: 'aayushsugandh4036',
        author: 'Aayush Sugandh',
        description:
          'This is a full course on AI Engineering that covers concepts, tools, and techniques used in the field of AI.',
        level: 'intermediate',
        language: 'English',
        thumbnailUrl: 'https://i.ytimg.com/vi/PAsodQoDhk4/hqdefault.jpg',
      },
      {
        name: 'Learn RAG in 60 minutes (Full Course) - Vector DB, Postgres, Semantic Search and More!',
        key: 'learn-rag-in-60-minutes',
        type: 'video',
        videoId: 'tJNroDId2Ks',
        channel: 'RoadsideCoder',
        author: 'Roadside Coder',
        description:
          'Learn RAG in 60 minutes (Full Course) - Vector DB, Postgres, Semantic Search and More!',
        level: 'intermediate',
        language: 'English',
        thumbnailUrl: 'https://i.ytimg.com/vi/tJNroDId2Ks/hqdefault.jpg',
      },
    ],
  },
  {
    name: 'DevOps',
    key: 'devops',
    resources: [
      {
        name: 'Full CI/CD Deployment Af Soomaali — GitHub to VPS with Next.js, Nginx & Cloudflare',
        key: 'full-cicd-deployment-af-soomaali',
        type: 'video',
        videoId: '9KER-0MfDMk',
        channel: 'dugsiiye',
        author: 'Dugsiiye',
        description:
          'Full CI/CD Deployment Af Soomaali — GitHub to VPS with Next.js, Nginx & Cloudflare',
        level: 'intermediate',
        language: 'Somali',
        thumbnailUrl: 'https://i.ytimg.com/vi/9KER-0MfDMk/hqdefault.jpg',
      },
    ],
  },
  {
    name: 'Cloud Computing',
    key: 'cloud-computing',
    resources: [
      {
        name: 'AWS Course for Beginners - Full AWS Tutorial',
        key: 'aws-course-for-beginners',
        type: 'playlist',
        playlistId: 'PL7iMyoQPMtAN4xl6oWzafqJebfay7K8KP',
        channel: 'RahulWagh',
        author: 'Rahul Wagh',
        description: 'AWS Course for Beginners - Full AWS Tutorial',
        level: 'beginner',
        language: 'English',
        thumbnailUrl: 'https://i.ytimg.com/vi/bO25vbkoJlA/hqdefault.jpg',
      },
    ],
  },
  {
    name: 'Dev Tools',
    key: 'dev-tools',
    resources: [
      {
        name: 'Git and GitHub for Beginners - Crash Course',
        key: 'git-and-github-for-beginners',
        type: 'video',
        videoId: '7dF4hQEcJbs',
        channel: 'abdifatahdev',
        author: 'Abdifatah Bashi',
        description: 'Git and GitHub for Beginners - Crash Course',
        level: 'beginner',
        language: 'Somali',
        thumbnailUrl: 'https://i.ytimg.com/vi/7dF4hQEcJbs/hqdefault.jpg',
      },
      {
        name: 'Baro Claude Code Af Soomaali Full Course | Skills | Agents Iyo MCP',
        key: 'baro-claude-code-af-soomaali-full-course',
        type: 'video',
        videoId: 'XRuSZG_3Jlg',
        channel: 'dugsiiye',
        author: 'Dugsiiye',
        description:
          'Baro Claude Code Af Soomaali Full Course | Skills | Agents Iyo MCP',
        level: 'intermediate',
        language: 'Somali',
        thumbnailUrl: 'https://i.ytimg.com/vi/XRuSZG_3Jlg/hqdefault.jpg',
      },
      {
        name: 'Docker Tutorial for Beginners - Learn Docker in 2 Hours',
        key: 'docker-full-course',
        type: 'video',
        videoId: '_YEUMen_khg',
        channel: 'codebasics',
        author: 'Codebasics',
        description: 'Docker Tutorial for Beginners - Learn Docker in 2 Hours',
        level: 'beginner',
        language: 'English',
        thumbnailUrl: 'https://i.ytimg.com/vi/_YEUMen_khg/hqdefault.jpg',
      },
    ],
  },
  {
    name: 'AI Agents',
    key: 'ai-agents',
    resources: [
      {
        name: 'AI Agent Zero to Hero in 4 Hours | FREE course for everyone',
        key: 'ai-agent-zero-to-hero-in-4-hours',
        type: 'video',
        videoId: '7ElUERiYR08',
        channel: 'AbhishekVeeramalla',
        author: 'Abhishek Veeramalla',
        description:
          'AI Agent Zero to Hero in 4 Hours | FREE course for everyone',
        level: 'beginner',
        language: 'English',
        thumbnailUrl: 'https://i.ytimg.com/vi/7ElUERiYR08/hqdefault.jpg',
      },
      {
        name: 'Build an AI Job Hunting Team with Claude Code (Step by Step)',
        key: 'build-an-ai-job-hunting-team-with-claude-code',
        type: 'video',
        videoId: 'isa55iH8aj4',
        channel: 'RoadsideCoder',
        author: 'Roadside Coder',
        description:
          'Build an AI Job Hunting Team with Claude Code (Step by Step)',
        level: 'intermediate',
        language: 'English',
        thumbnailUrl: 'https://i.ytimg.com/vi/isa55iH8aj4/hqdefault.jpg',
      },
    ],
  },
];
