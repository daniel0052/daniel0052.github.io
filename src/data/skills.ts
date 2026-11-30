// Fonte: docs/content.md › Habilidades (C-SKILL-*).
export interface SkillGroup { title: string; items: string[] }

export const skillsSection = {
  title: 'Tecnologias que uso no estágio', // C-SKILL-0
  text: 'São as ferramentas dos projetos em que trabalho. Ainda estou aprendendo cada uma delas, sem dizer que domino todas.', // C-SKILL-00
};

export const skills: SkillGroup[] = [
  { title: 'Interface', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] }, // C-SKILL-1
  { title: 'Servidor e dados', items: ['Node.js', 'NestJS', 'Express', 'PostgreSQL', 'Prisma', 'Docker'] }, // C-SKILL-2
];
