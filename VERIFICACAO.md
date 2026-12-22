# Verificação

- `npm ci`, `npm run build` e `npm run typecheck` executados localmente sem erros antes da entrega.
- Prints do hero em desktop (1440×900) e mobile (390×844) gerados e inspecionados visualmente (nav sem sombra/faixa escura atrás, rosto livre, CTA visível).
- A suíte completa de interface (Chromium, axe, capturas responsivas) roda no GitHub Actions via `.github/workflows/verify.yml`, com `scripts/verify-site.cjs` já adaptado aos dados da Naiana Brito (foto do hero, WhatsApp 5562992779335, Instagram e âncora `#naiana`).
- WhatsApp confirmado no link público da bio (@naiananutrianapolis); CRN, endereço, modalidades e valores não afirmados por não estarem confirmados nas fontes públicas.
