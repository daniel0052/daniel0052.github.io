// Fonte: docs/content.md › Projetos (C-PROJ-*).
export interface Project {
  title: string;
  description: string;
  stack: string[];
  image: string;
  imageAlt: string;
  demo?: string;
  repo?: string;
}

export const projects: Project[] = [
  {
    // C-PROJ-1
    title: 'Coworking SECTI',
    description: 'Projeto do estágio: plataforma de agendamento dos espaços do coworking público da Secretaria de Ciência, Tecnologia e Inovação de Guarapuava.',
    stack: ['NestJS', 'Next.js', 'PostgreSQL', 'Prisma'],
    image: '/projects/coworking-secti.svg',
    imageAlt: 'Ilustração de um calendário de agendamento com horários reservados',
    demo: 'https://coworking-secti.guarapuava.pr.gov.br/',
  },
  {
    // C-PROJ-2
    title: 'Portal SECTI',
    description: 'Projeto do estágio: site institucional da Secretaria de Ciência, Tecnologia e Inovação de Guarapuava, com CMS para a equipe publicar conteúdo sem depender do desenvolvedor.',
    stack: ['Strapi', 'PostgreSQL'],
    image: '/projects/portal-secti.svg',
    imageAlt: 'Ilustração de um portal com notícias e um editor de conteúdo',
    demo: 'https://secti.guarapuava.pr.gov.br/',
  },
];
