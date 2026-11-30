// Fonte: docs/content.md › Experiência (C-EXP-*) e Formação (C-EDU-*).
// Datas em ISO (AAAA-MM); `end` ausente = atual. Ordem: mais recente primeiro.
export interface Experience { role: string; org: string; mode?: string; start: string; end?: string; highlights: string[] }
export interface Education { course: string; institution: string; start: string; end: string; expected?: boolean }

export const experience: Experience[] = [
  {
    // C-EXP-1
    role: 'Estagiário de Desenvolvimento',
    org: 'Secretaria de Ciência, Tecnologia e Inovação (SECTI), Prefeitura de Guarapuava',
    mode: 'Presencial',
    start: '2026-01',
    highlights: [
      'Participo do desenvolvimento da plataforma de agendamento do Coworking SECTI (NestJS, Next.js, PostgreSQL e Prisma).',
      'Participo do portal institucional da SECTI, feito com o CMS Strapi.',
    ],
  },
];

export const education: Education[] = [
  // C-EDU-1
  { course: 'Tecnologia em Sistemas para Internet', institution: 'Universidade Tecnológica Federal do Paraná (UTFPR)', start: '2024-10', end: '2027-12', expected: true },
  // C-EDU-2
  { course: 'Técnico em Desenvolvimento de Sistemas · 1.200 h', institution: 'UniCesumar', start: '2024-02', end: '2025-09' },
];
