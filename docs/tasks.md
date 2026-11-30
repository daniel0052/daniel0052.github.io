---
status: draft
---
# Tarefas
- [x] T-01 (—) Criar projeto Astro + TS, CI (audit, check, build), Playwright e axe · depends on: —
- [x] T-02 (US-05) Tokens em CSS, tema claro/escuro sem flash, botão de tema · depends on: T-01
- [x] T-03 (US-01) Layout base, SEO (meta, OG, sitemap, robots), 404 e hero animado · depends on: T-02
- [x] T-04 (US-02) Seções Sobre e Habilidades com animação ao rolar · depends on: T-03
- [x] T-05 (US-03) Dados de projetos e cards · depends on: T-03
- [x] T-06 (US-04) Contato com e-mail ofuscado e aviso de privacidade · depends on: T-03
- [x] T-07 (NFR-SEC-02) CSP em `<meta>`, `CNAME` e deploy no GitHub Pages via Actions · depends on: T-06
- [ ] T-08 (NFR-02) Revisão Lighthouse, responsivo 320–1920px e reduced-motion · depends on: T-04, T-05, T-07 — responsivo (375/1440) e reduced-motion testados; **falta rodar Lighthouse** no site publicado

## Rodada 2 (Forja 0.4: conteúdo como spec)
- [x] T-09 (US-01..US-04) Traduzir `docs/content.md` para `src/data/` (perfil, habilidades, projetos, contatos), com comentário apontando a seção · depends on: —
- [x] T-10 (US-03) Ilustrações dos projetos Coworking SECTI e Portal SECTI; esconder "Código" sem repositório · depends on: T-09
- [x] T-11 (US-06) Dados de experiência/formação e seção `#experience` em linha do tempo (`<ol>`, `<time>`, "Atual") · depends on: T-09
- [x] T-12 (US-01, US-04) Remover o selo "Disponível" e a chamada sobre vagas; testes de fumaça atualizados · depends on: T-09
