export type SkillCategory =
  | 'frontend'
  | 'backend'
  | 'data'
  | 'cloud'
  | 'devops'
  | 'mobile'
  | 'product'
  | 'soft';

export interface SkillDefinition {
  id: string;
  label: string;
  category: SkillCategory;
  keywords: string[];
}

export const SKILLS: SkillDefinition[] = [
  {
    id: 'javascript',
    label: 'JavaScript',
    category: 'frontend',
    keywords: ['javascript', 'js', 'ecmascript']
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    category: 'frontend',
    keywords: ['typescript', 'ts']
  },
  {
    id: 'react',
    label: 'React',
    category: 'frontend',
    keywords: ['react', 'react.js', 'reactjs']
  },
  {
    id: 'nextjs',
    label: 'Next.js',
    category: 'frontend',
    keywords: ['next.js', 'nextjs']
  },
  {
    id: 'vue',
    label: 'Vue',
    category: 'frontend',
    keywords: ['vue', 'vue.js', 'vuejs']
  },
  {
    id: 'angular',
    label: 'Angular',
    category: 'frontend',
    keywords: ['angular', 'angular.js', 'angularjs']
  },
  {
    id: 'html',
    label: 'HTML',
    category: 'frontend',
    keywords: ['html', 'html5', 'markup']
  },
  {
    id: 'css',
    label: 'CSS',
    category: 'frontend',
    keywords: ['css', 'css3', 'stylesheets']
  },
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    category: 'frontend',
    keywords: ['tailwind', 'tailwindcss']
  },
  {
    id: 'redux',
    label: 'Redux',
    category: 'frontend',
    keywords: ['redux', 'redux toolkit']
  },
  {
    id: 'node',
    label: 'Node.js',
    category: 'backend',
    keywords: ['node.js', 'nodejs', 'node']
  },
  {
    id: 'express',
    label: 'Express',
    category: 'backend',
    keywords: ['express', 'express.js', 'expressjs']
  },
  {
    id: 'python',
    label: 'Python',
    category: 'backend',
    keywords: ['python']
  },
  {
    id: 'django',
    label: 'Django',
    category: 'backend',
    keywords: ['django']
  },
  {
    id: 'flask',
    label: 'Flask',
    category: 'backend',
    keywords: ['flask']
  },
  {
    id: 'java',
    label: 'Java',
    category: 'backend',
    keywords: ['java']
  },
  {
    id: 'spring',
    label: 'Spring Boot',
    category: 'backend',
    keywords: ['spring', 'spring boot']
  },
  {
    id: 'go',
    label: 'Go',
    category: 'backend',
    keywords: ['golang', 'go language']
  },
  {
    id: 'mysql',
    label: 'MySQL',
    category: 'backend',
    keywords: ['mysql']
  },
  {
    id: 'postgres',
    label: 'PostgreSQL',
    category: 'backend',
    keywords: ['postgres', 'postgresql']
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    category: 'backend',
    keywords: ['mongodb', 'mongo']
  },
  {
    id: 'redis',
    label: 'Redis',
    category: 'backend',
    keywords: ['redis']
  },
  {
    id: 'aws',
    label: 'AWS',
    category: 'cloud',
    keywords: ['aws', 'amazon web services']
  },
  {
    id: 'azure',
    label: 'Azure',
    category: 'cloud',
    keywords: ['azure', 'microsoft azure']
  },
  {
    id: 'gcp',
    label: 'Google Cloud',
    category: 'cloud',
    keywords: ['gcp', 'google cloud']
  },
  {
    id: 'docker',
    label: 'Docker',
    category: 'devops',
    keywords: ['docker', 'containers']
  },
  {
    id: 'kubernetes',
    label: 'Kubernetes',
    category: 'devops',
    keywords: ['kubernetes', 'k8s']
  },
  {
    id: 'ci_cd',
    label: 'CI/CD',
    category: 'devops',
    keywords: ['ci/cd', 'continuous integration', 'continuous delivery', 'github actions', 'gitlab ci']
  },
  {
    id: 'jest',
    label: 'Jest',
    category: 'devops',
    keywords: ['jest', 'unit testing']
  },
  {
    id: 'cypress',
    label: 'Cypress',
    category: 'devops',
    keywords: ['cypress', 'e2e tests']
  },
  {
    id: 'react_native',
    label: 'React Native',
    category: 'mobile',
    keywords: ['react native']
  },
  {
    id: 'flutter',
    label: 'Flutter',
    category: 'mobile',
    keywords: ['flutter', 'dart']
  },
  {
    id: 'swift',
    label: 'Swift',
    category: 'mobile',
    keywords: ['swift', 'ios']
  },
  {
    id: 'kotlin',
    label: 'Kotlin',
    category: 'mobile',
    keywords: ['kotlin', 'android']
  },
  {
    id: 'sql',
    label: 'SQL',
    category: 'data',
    keywords: ['sql', 't-sql', 'pl/sql']
  },
  {
    id: 'powerbi',
    label: 'Power BI',
    category: 'data',
    keywords: ['power bi', 'powerbi']
  },
  {
    id: 'tableau',
    label: 'Tableau',
    category: 'data',
    keywords: ['tableau']
  },
  {
    id: 'pandas',
    label: 'Pandas',
    category: 'data',
    keywords: ['pandas']
  },
  {
    id: 'numpy',
    label: 'NumPy',
    category: 'data',
    keywords: ['numpy']
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    category: 'data',
    keywords: ['machine learning', 'ml', 'scikit-learn', 'sklearn']
  },
  {
    id: 'deep_learning',
    label: 'Deep Learning',
    category: 'data',
    keywords: ['deep learning', 'pytorch', 'tensorflow', 'keras']
  },
  {
    id: 'nlp',
    label: 'NLP',
    category: 'data',
    keywords: ['nlp', 'natural language processing']
  },
  {
    id: 'product_management',
    label: 'Product Management',
    category: 'product',
    keywords: ['product management', 'product manager']
  },
  {
    id: 'agile',
    label: 'Agile / Scrum',
    category: 'product',
    keywords: ['agile', 'scrum', 'kanban']
  },
  {
    id: 'jira',
    label: 'Jira',
    category: 'product',
    keywords: ['jira']
  },
  {
    id: 'communication',
    label: 'Communication',
    category: 'soft',
    keywords: ['communication', 'stakeholder management', 'presentation']
  },
  {
    id: 'leadership',
    label: 'Leadership',
    category: 'soft',
    keywords: ['leadership', 'team lead', 'mentoring']
  },
  {
    id: 'problem_solving',
    label: 'Problem Solving',
    category: 'soft',
    keywords: ['problem solving', 'analytical thinking', 'critical thinking']
  },
  {
    id: 'collaboration',
    label: 'Collaboration',
    category: 'soft',
    keywords: ['collaboration', 'teamwork', 'cross-functional']
  },
  {
    id: 'time_management',
    label: 'Time Management',
    category: 'soft',
    keywords: ['time management', 'prioritization']
  }
];

export type ExtractedSkill = {
  id: string;
  label: string;
  category: SkillCategory;
  occurrences: number;
};

export function extractSkillsFromText(text: string): ExtractedSkill[] {
  const normalized = text.toLowerCase();
  const results: ExtractedSkill[] = [];

  for (const skill of SKILLS) {
    let occurrences = 0;
    for (const kw of skill.keywords) {
      const pattern = new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
      const matches = normalized.match(pattern);
      if (matches) {
        occurrences += matches.length;
      }
    }
    if (occurrences > 0) {
      results.push({
        id: skill.id,
        label: skill.label,
        category: skill.category,
        occurrences
      });
    }
  }

  results.sort((a, b) => b.occurrences - a.occurrences || a.label.localeCompare(b.label));
  return results;
}

