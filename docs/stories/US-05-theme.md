---
status: ready
---
# US-05 Tema claro/escuro (FR-05)
Como visitante, quero escolher o tema claro ou escuro.

- **US-05.AC-1** Dado `prefers-color-scheme: light` e nenhuma escolha salva, quando abro, então vejo o tema claro (e o escuro no caso inverso).
- **US-05.AC-2** Dado o botão de tema, quando clico, então o tema troca e a escolha fica em `localStorage`.
- **US-05.AC-3** Dado uma escolha salva, quando recarrego, então o tema salvo aparece sem flash do outro tema.
- **US-05.AC-4** Dado qualquer tema, então texto/fundo, muted/fundo e texto sobre accent têm contraste ≥ 4,5:1.
