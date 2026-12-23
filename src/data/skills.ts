export type SkillCategory = {
  name: string     // the real category name (read by screen readers)
  file: string     // the "window title" shown on screen
  skills: string[]
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: 'Languages',
    file: 'languages.exe',
    skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL'],
  },
  {
    name: 'Databases',
    file: 'databases.exe',
    skills: ['PostgreSQL', 'MySQL', 'DynamoDB'],
  },
  {
    name: 'Frameworks & Libraries',
    file: 'frameworks.exe',
    skills: ['React', 'NestJS', 'Flask', 'TypeORM', 'Jest', 'Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    name: 'Tools & Platforms',
    file: 'tools.exe',
    skills: ['Git', 'GitHub', 'VS Code', 'Docker', 'AWS', 'Claude Code', 'Postman', 'Swagger'],
  },
]

// Total number of skills, counted from the list above so it never goes stale.
export const SKILL_COUNT = SKILL_CATEGORIES.reduce(
  (total, category) => total + category.skills.length,
  0
)
