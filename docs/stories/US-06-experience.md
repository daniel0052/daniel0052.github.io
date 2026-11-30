---
status: ready
---
# US-06 Experiência e formação (FR-06)
Como recrutador, quero ver onde o Daniel trabalhou e o que estudou, para entender a trajetória dele.

**Depende de:** `docs/content.md` › Experiência e Formação; Q-08.

- **US-06.AC-1** Dado que rolo até `#experience`, então vejo os itens de Experiência em ordem do mais recente para o mais antigo, cada um com cargo, organização e período.
- **US-06.AC-2** Dado um item marcado "atual", então ele mostra "Atual" no lugar da data de fim.
- **US-06.AC-3** Dado a seção, então vejo também a Formação com curso, instituição e período.
- **US-06.AC-4** Dado um leitor de tela, então a lista é uma linha do tempo semântica (`<ol>`), com datas em `<time>`.
- **US-06.AC-5** Dado `prefers-reduced-motion: reduce`, então a linha do tempo aparece sem animação de movimento.
