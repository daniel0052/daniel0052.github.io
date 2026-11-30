---
status: ready
---
# Spec: danielfariaslima.dev

> Trilha `low` · tamanho `small` · tipo `web`. Marcado `ready` pelo agente (permitido na trilha `low`).

## Objetivo
Portfólio de desenvolvedor júnior em desenvolvimento web que mostra habilidades, projetos e domínio de design, com uma página dinâmica, animada e que surpreende. **Métrica (suposição, ver Q-02):** recrutador encontra projetos e um canal de contato em menos de 30 s.

## Personas
- **Recrutador(a):** 18–35 anos, alta familiaridade com tecnologia, celular ou desktop. Quer avaliar rápido stack, projetos e como entrar em contato.
- **Desenvolvedor(a):** avalia qualidade do código, criatividade e atenção a detalhes (animações, acessibilidade, performance).

## Páginas (suposição, ver Q-01)
Site de uma página (`/`) com âncoras, mais `404`:

| Seção | Conteúdo |
|---|---|
| Hero | Nome, título "Desenvolvedor Web Júnior", frase curta, animação de entrada, CTAs "Ver projetos" e "Contato" |
| Sobre | Bio curta, foto opcional |
| Habilidades | Grade de tecnologias com animação ao rolar |
| Experiência | Linha do tempo de experiência e formação |
| Projetos | Cards (imagem, descrição, stack, links para demo e repositório) |
| Contato | Links (e-mail, LinkedIn, GitHub) abrindo em nova aba |

**Ação principal:** visualizar e entrar em contato por link (`target="_blank" rel="noopener noreferrer"`). Sem formulário.

## Requisitos funcionais
- **FR-01** Exibir hero com nome, título e CTAs animados.
- **FR-02** Exibir seções Sobre e Habilidades.
- **FR-03** Exibir projetos a partir de um arquivo de dados (fácil adicionar novos).
- **FR-04** Exibir links de contato abrindo em nova aba.
- **FR-05** Alternar tema claro/escuro, respeitando `prefers-color-scheme` e lembrando a escolha.
- **FR-06** Exibir experiência profissional e formação em linha do tempo.

## Requisitos não funcionais
- **NFR-01** Responsivo, mobile-first (320px a 1920px).
- **NFR-02** Lighthouse ≥ 90 em Performance, Acessibilidade, Boas práticas e SEO.
- **NFR-03** Acessibilidade básica: contraste AA, navegação por teclado, foco visível, `prefers-reduced-motion` desliga animações não essenciais.
- **NFR-04** SEO: `title`, `description`, Open Graph, `sitemap.xml`, `robots.txt`.
- **NFR-SEC-01** HTTPS em todo o site (domínio `.dev` exige HSTS). *Controles mínimos · OWASP A02/A05.*
- **NFR-SEC-02** Cabeçalhos de segurança: CSP, HSTS, X-Content-Type-Options, Referrer-Policy. *OWASP A05.*
- **NFR-SEC-03** Links externos com `rel="noopener noreferrer"`. *OWASP A05 (tabnabbing).*
- **NFR-SEC-04** Dependências fixadas e `npm audit` no CI. *OWASP A06.*
- **NFR-SEC-05** `personal_data`: publicar só os dados de contato que o dono escolher; e-mail ofuscado contra robôs; nenhuma coleta de dados de visitantes; aviso de privacidade curto no rodapé. *LGPD · ASVS nível 1.*

## Regras de negócio
Nenhuma.

## Escopo
**Dentro:** site estático de uma página, tema claro/escuro, animações, projetos em arquivo de dados, deploy com domínio próprio.
**Fora:** blog, CMS, formulário de contato, login, back-end, banco de dados, multi-idioma (ver Q-04).

## Histórias
- [US-01](stories/US-01-hero.md) Hero de impacto
- [US-02](stories/US-02-about-skills.md) Sobre e habilidades
- [US-03](stories/US-03-projects.md) Projetos
- [US-04](stories/US-04-contact.md) Contato
- [US-05](stories/US-05-theme.md) Tema claro/escuro
- [US-06](stories/US-06-experience.md) Experiência e formação
