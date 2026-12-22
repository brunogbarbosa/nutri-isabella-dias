# Isabella Dias | Nutricionista em Manaus — esportiva, clínica e comportamental

Site editorial de Isabella Dias (@isabelladiaspe), desenvolvido em Next.js (App Router), React e TypeScript a partir do template Editorial Oliva Premium. A página apresenta os focos em nutrição esportiva, clínica e comportamental, o atendimento presencial em Manaus (AM) e online, o processo, respostas a dúvidas e o contato pelo WhatsApp.

## Desenvolvimento

```bash
npm ci
npm run dev
```

## Build e verificação

```bash
npm run build
npm run typecheck
```

O workflow `.github/workflows/verify.yml` roda build, typecheck e validação de interface (Chromium + axe) no GitHub Actions a cada push.

## Deploy na Vercel

1. Importe este repositório na Vercel (framework detectado: Next.js, ver `vercel.json`).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL` com a URL pública final (usada em metadados/Open Graph).
3. Deploy automático a cada push na branch principal.

## Dados e pendências

- WhatsApp confirmado no link da bio do Instagram (@isabelladiaspe): bio.site/isabelladiasnutri aponta para wa.me/5592995083072, com opções de consulta online e presencial. Todos os CTAs usam esse número, com mensagens pré-preenchidas por modalidade.
- Focos (nutrição esportiva, clínica e comportamental), cidade/modalidade (Manaus presencial e online) e meia-maratona conforme a bio do perfil. O "42 km" da bio não é afirmado como prova concluída no site.
- CRN, endereço do consultório e valores não confirmados nas fontes públicas — não afirmados no site.
- Paleta extraída das fotos públicas dela (verde profundo #22402f, verde #2f5d43, terracota #d98a4b/#c96a32, creme #fbf5e9 e marfim #faf3e3) — interpretação visual.
- Monograma "ID" vetorial criado para este site (arco + ID + ponto terracota); não é logo oficial — substituir pelo arquivo oficial se ela fornecer.
- Sem imagem OG por padrão (padrão do template); adicionar se solicitado.
- Confirmar com a profissional: CRN, endereço, valores e textos antes da divulgação oficial.
