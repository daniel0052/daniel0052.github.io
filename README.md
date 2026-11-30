# danielfariaslima.dev

Portfólio de Daniel Farias Lima, estagiário de desenvolvimento web: um site de uma página, animado, com tema claro/escuro, habilidades, projetos e links de contato.

## Stack
Astro + TypeScript, CSS com design tokens, hospedado no GitHub Pages em https://daniel0052.github.io. Veja `docs/decisions.md`.

## Como rodar
```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # gera dist/
```

## Como testar
```bash
npm run check    # tipos e templates
npm test         # Playwright: fumaça, responsivo, tema, acessibilidade (axe)
```

## Documentação
- Especificação: `docs/spec.md` e `docs/stories/`
- Tarefas: `docs/tasks.md` · Dúvidas: `docs/questions.md`
- Design: `design/tokens.json` e `design/preview.html`

Criado com a [Forja](https://github.com/daniel0052/forja).
