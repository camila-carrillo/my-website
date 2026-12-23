export type SkillCategory = {
  name: string     // shown as the box heading
  skills: string[]
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: 'Languages',
    skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL'],
  },
  {
    name: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'DynamoDB'],
  },
  {
    name: 'Frameworks & Libraries',
    skills: ['React', 'NestJS', 'Flask', 'TypeORM', 'Jest', 'Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    name: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'VS Code', 'Docker', 'AWS', 'Claude Code', 'Postman', 'Swagger'],
  },
]

// Total number of skills, counted from the list above so it never goes stale.
export const SKILL_COUNT = SKILL_CATEGORIES.reduce(
  (total, category) => total + category.skills.length,
  0
)
