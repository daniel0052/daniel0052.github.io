---
status: proposed
---
# Decisões técnicas (projeto `small`)
Nada estava definido no `project.md`; tudo abaixo é proposta do agente.

| Item | Escolha | Por quê | Alternativas |
|---|---|---|---|
| Front-end | **Astro 7** (saída estática) + TypeScript | HTML puro (rápido, ótimo SEO), componentes, JS só onde precisa | HTML/CSS/JS + Vite (sem componentes); Next.js (pesado para site estático) |
| Estilo | CSS com custom properties vindas de `design/tokens.json` | Sem dependência, controle total dos tokens | Tailwind; CSS-in-JS |
| Animações | CSS + `IntersectionObserver`; **Motion** (motion.dev) só no hero se preciso | Leve, respeita `prefers-reduced-motion` | GSAP (mais pesado); Three.js (excesso) |
| Back-end / Banco | **Nenhum** | Conteúdo em `src/data/*.ts`; contato por links | Headless CMS (fora do escopo) |
| Hospedagem | **GitHub Pages** (escolha do dono, Q-06) em `https://daniel0052.github.io` (repositório `daniel0052.github.io`), deploy por GitHub Actions. Domínio próprio fica para depois | Grátis, junto do repositório, HTTPS. Sem cabeçalhos HTTP próprios: CSP vai em `<meta>`; HSTS vem do preload do `github.io` | Cloudflare Pages (permite `_headers`); Vercel |
| Arquitetura | Uma página, seções como componentes Astro | Simples de manter | Multi-página |
| Testes | Fumaça: `astro check` + build, **Playwright** (links, responsivo, tema), **@axe-core/playwright** | Cobre testes da trilha `low`/`small` | Cypress; só Lighthouse CI |
| CI | GitHub Actions: `npm ci`, `npm audit --audit-level=high`, check, build, testes | Controles mínimos de segurança | — |
| Pacotes | npm com `package-lock.json` | Padrão | pnpm |

Sem modelo de dados (não há dados de usuário nem back-end); projetos ficam em `src/data/projects.ts`.

> Atualização (implementação): Astro 5 tinha vulnerabilidades críticas (`npm audit`); o projeto usa **Astro 7.4**.
