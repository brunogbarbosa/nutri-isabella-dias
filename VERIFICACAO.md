# Verificação

- `npm ci`, `npm run build` e `npm run typecheck` executados localmente sem erros antes da entrega.
- Prints do hero em desktop (1440×900) e mobile (390×844) gerados e inspecionados visualmente (nav sem sombra/faixa escura no topo, rosto livre, CTA visível).
- A suíte completa de interface (Chromium, axe, capturas responsivas) roda no GitHub Actions via `.github/workflows/verify.yml`, com `scripts/verify-site.cjs` já adaptado aos dados da Isabella Dias (foto do hero, WhatsApp wa.me/5592995083072, Instagram @isabelladiaspe e âncora `#isabella`).
- WhatsApp, focos, cidade e modalidades confirmados na bio do Instagram e no link bio.site/isabelladiasnutri; CRN, endereço e valores não afirmados por não estarem confirmados nas fontes públicas.
