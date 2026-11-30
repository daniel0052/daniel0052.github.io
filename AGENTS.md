# AGENTS.md

Portfólio pessoal `danielfariaslima.dev` · web · `small` · trilha `low` · risco `personal_data`.

## Stack
Astro 7 (estático) + TypeScript · CSS com custom properties de `design/tokens.json` · animações em CSS + IntersectionObserver · GitHub Pages · testes com Playwright + @axe-core/playwright. Detalhes em `docs/decisions.md`.

## Comandos
- `npm ci` instalar · `npm run dev` servidor local · `npm run build` gerar `dist/`
- `npm run check` (`astro check`) · `npm test` (Playwright, fumaça) · `npm audit --audit-level=high`

## Convenções
- Nomes de arquivos, ids e código em inglês; textos do site e docs em pt-BR.
- Seções em `src/components/`, dados em `src/data/` (projetos, habilidades, contatos).
- Só use cores, fontes e raios dos tokens; contraste ≥ 4,5:1 nos dois temas.
- Toda animação respeita `prefers-reduced-motion`.
- Links externos: `target="_blank" rel="noopener noreferrer"`.
- Nada de scripts de terceiros, formulários ou coleta de dados de visitantes; e-mail nunca em texto puro no HTML.
- CSP em `<meta>` no layout (GitHub Pages não aceita cabeçalhos); nada de script ou style inline; nunca `set:html` com conteúdo externo.

## Trilha `low`
- Ordem fixa: spec → perguntas respondidas (`clarify`) → decisões, plano, tarefas e visual → implementação só quando o usuário pedir.
- Sem aprovação de cada documento; o agente pode marcar `ready` depois que as perguntas bloqueantes foram respondidas.
- Testes de fumaça: build sem erro, links, responsivo (375 e 1440px), tema, axe sem violações sérias.
- `implement <id>`: só quando o usuário pedir. Testes primeiro citando o critério (`// US-01.AC-1`), implemente, marque a tarefa em `docs/tasks.md` e pare, indicando a próxima história.
- Não invente regra de negócio nem conteúdo. Textos, projetos, habilidades e links do site vêm de `docs/content.md`; o que faltar fica em branco e bloqueia as seções que dependem dele. Dúvidas vão para `docs/questions.md` com a coluna Bloqueia.

## Forja
When asked for /forja or a Forja step (spec, clarify, decisions, plan, tasks, visual, implement <id>), read .forja/workflow.md and follow it.
If `project.md` does not exist in the project root yet, stop and tell the user (in Portuguese): open `.forja/pipeline.html` in a browser, fill it in, and save `project.md` in the project root, next to this file.
