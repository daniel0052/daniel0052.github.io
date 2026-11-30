---
status: ready
---
# US-01 Hero de impacto (FR-01)
Como recrutador, quero ver logo de cara quem é o Daniel e o que ele faz, para decidir se continuo.

**Depende de:** `docs/content.md` › Perfil (Hero); Q-03.

- **US-01.AC-1** Dado que abro `/`, quando a página carrega, então vejo nome, título e os CTAs "Ver projetos" e "Contato" acima da dobra em 375px e 1440px.
- **US-01.AC-2** Dado o hero carregado, quando a animação de entrada roda, então termina em até 1,2 s sem layout shift (CLS < 0,1).
- **US-01.AC-3** Dado `prefers-reduced-motion: reduce`, quando abro a página, então o conteúdo aparece sem animação de movimento.
- **US-01.AC-4** Dado o CTA "Ver projetos", quando clico, então a página rola até `#projects`.
