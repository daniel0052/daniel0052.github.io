---
status: draft
---
# Segurança (trilha `low`, ASVS nível 1)

## Modelo de ameaças
| O que proteger | De quem | Como |
|---|---|---|
| E-mail do dono (`personal_data`) | Robôs que coletam e-mail | E-mail montado no cliente (US-04.AC-3) |
| Visitantes | Tabnabbing, script injetado | `rel="noopener noreferrer"`, CSP restrita, sem scripts de terceiros |
| Domínio e deploy | Sequestro de conta, dependência maliciosa | 2FA no GitHub e no registrador do domínio, `npm audit`, Dependabot |

## Checklist
- [ ] Segredos só em variável de ambiente; `.env` no `.gitignore` (nenhum segredo previsto)
- [x] Validação de entrada no servidor: N/A (sem servidor)
- [x] Saída escapada: Astro escapa por padrão; proibido `set:html` com conteúdo externo
- [x] Cabeçalhos: GitHub Pages não permite cabeçalhos próprios. CSP e Referrer-Policy vão em `<meta>` (`script-src 'self'`, sem inline); HSTS vem do preload do `github.io`; X-Content-Type-Options `nosniff` já é enviado pelo Pages. Risco aceito: sem `frame-ancestors` (não funciona em meta).
- [x] Hash de senha: N/A (sem contas)
- [x] Dependências fixadas, `npm audit` no CI, Dependabot
- [ ] HTTPS (GitHub Pages em `github.io`, que tem HSTS preload)
- [x] `personal_data`: só dados escolhidos pelo dono; sem coleta de visitantes; sem log pessoal; anti-spam de formulário N/A; aviso "este site não coleta dados" no rodapé
