import type { SkillCategory } from './skills';

export interface JobRole {
  id: string;
  title: string;
  medianSalary: number;
  currency: string;
  level: 'junior' | 'mid' | 'senior';
  focus: SkillCategory[];
  coreSkills: string[];
  niceToHaveSkills: string[];
  marketDemand: 1 | 2 | 3 | 4 | 5;
}

export const JOB_ROLES: JobRole[] = [
  {
    id: 'frontend_junior',
    title: 'Junior Frontend Engineer',
    medianSalary: 55000,
    currency: 'USD',
    level: 'junior',
    focus: ['frontend'],
    coreSkills: ['javascript', 'html', 'css', 'react', 'git'],
    niceToHaveSkills: ['typescript', 'tailwind', 'jest'],
    marketDemand: 5
  },
  {
    id: 'frontend_mid',
    title: 'Frontend Engineer',
    medianSalary: 85000,
    currency: 'USD',
    level: 'mid',
    focus: ['frontend'],
    coreSkills: ['javascript', 'typescript', 'react', 'html', 'css', 'redux'],
    niceToHaveSkills: ['nextjs', 'jest', 'cypress', 'tailwind'],
    marketDemand: 5
  },
  {
    id: 'frontend_senior',
    title: 'Senior Frontend Engineer',
    medianSalary: 115000,
    currency: 'USD',
    level: 'senior',
    focus: ['frontend'],
    coreSkills: ['typescript', 'react', 'redux', 'testing', 'architecture'],
    niceToHaveSkills: ['nextjs', 'node', 'design systems'],
    marketDemand: 4
  },
  {
    id: 'fullstack_mid',
    title: 'Fullstack Engineer',
    medianSalary: 95000,
    currency: 'USD',
    level: 'mid',
    focus: ['frontend', 'backend'],
    coreSkills: ['javascript', 'typescript', 'react', 'node', 'express', 'postgres'],
    niceToHaveSkills: ['aws', 'docker', 'ci_cd', 'kubernetes'],
    marketDemand: 5
  },
  {
    id: 'backend_mid',
    title: 'Backend Engineer',
    medianSalary: 90000,
    currency: 'USD',
    level: 'mid',
    focus: ['backend'],
    coreSkills: ['node', 'express', 'mysql', 'redis', 'docker'],
    niceToHaveSkills: ['kubernetes', 'aws', 'ci_cd'],
    marketDemand: 4
  },
  {
    id: 'backend_senior',
    title: 'Senior Backend Engineer',
    medianSalary: 120000,
    currency: 'USD',
    level: 'senior',
    focus: ['backend'],
    coreSkills: ['java', 'spring', 'postgres', 'redis', 'architecture', 'scalability'],
    niceToHaveSkills: ['kubernetes', 'aws', 'ci_cd'],
    marketDemand: 4
  },
  {
    id: 'data_analyst',
    title: 'Data Analyst',
    medianSalary: 80000,
    currency: 'USD',
    level: 'mid',
    focus: ['data'],
    coreSkills: ['sql', 'powerbi', 'tableau', 'excel', 'communication'],
    niceToHaveSkills: ['python', 'pandas', 'statistics'],
    marketDemand: 5
  },
  {
    id: 'data_scientist',
    title: 'Data Scientist',
    medianSalary: 115000,
    currency: 'USD',
    level: 'mid',
    focus: ['data'],
    coreSkills: ['python', 'pandas', 'numpy', 'ml', 'statistics'],
    niceToHaveSkills: ['deep_learning', 'nlp', 'sql'],
    marketDemand: 4
  },
  {
    id: 'ml_engineer',
    title: 'ML Engineer',
    medianSalary: 125000,
    currency: 'USD',
    level: 'senior',
    focus: ['data'],
    coreSkills: ['python', 'ml', 'deep_learning', 'aws', 'docker'],
    niceToHaveSkills: ['kubernetes', 'gcp', 'data engineering'],
    marketDemand: 4
  },
  {
    id: 'cloud_engineer',
    title: 'Cloud Engineer',
    medianSalary: 110000,
    currency: 'USD',
    level: 'mid',
    focus: ['cloud', 'devops'],
    coreSkills: ['aws', 'docker', 'kubernetes', 'ci_cd', 'linux'],
    niceToHaveSkills: ['gcp', 'terraform', 'python'],
    marketDemand: 4
  },
  {
    id: 'devops_engineer',
    title: 'DevOps Engineer',
    medianSalary: 115000,
    currency: 'USD',
    level: 'mid',
    focus: ['devops'],
    coreSkills: ['ci_cd', 'docker', 'kubernetes', 'monitoring', 'scripting'],
    niceToHaveSkills: ['aws', 'gcp', 'security'],
    marketDemand: 5
  },
  {
    id: 'mobile_react_native',
    title: 'React Native Engineer',
    medianSalary: 95000,
    currency: 'USD',
    level: 'mid',
    focus: ['mobile', 'frontend'],
    coreSkills: ['react_native', 'javascript', 'typescript', 'mobile ui'],
    niceToHaveSkills: ['native modules', 'redux'],
    marketDemand: 4
  },
  {
    id: 'product_manager',
    title: 'Product Manager',
    medianSalary: 105000,
    currency: 'USD',
    level: 'mid',
    focus: ['product'],
    coreSkills: ['product_management', 'communication', 'agile', 'stakeholder management'],
    niceToHaveSkills: ['sql', 'analytics', 'ux'],
    marketDemand: 4
  },
  {
    id: 'engineering_manager',
    title: 'Engineering Manager',
    medianSalary: 135000,
    currency: 'USD',
    level: 'senior',
    focus: ['product', 'soft'],
    coreSkills: ['leadership', 'communication', 'architecture', 'people management'],
    niceToHaveSkills: ['cloud', 'devops'],
    marketDemand: 3
  },
  {
    id: 'qa_engineer',
    title: 'QA Automation Engineer',
    medianSalary: 80000,
    currency: 'USD',
    level: 'mid',
    focus: ['devops'],
    coreSkills: ['cypress', 'jest', 'selenium', 'automation'],
    niceToHaveSkills: ['javascript', 'python', 'ci_cd'],
    marketDemand: 4
  }
  // You can extend this list up to ~30 roles as needed.
];

