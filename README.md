# Naiana Brito | Nutricionista em Anápolis/GO

Site editorial de Naiana Brito (@naiananutrianapolis), desenvolvido em Next.js (App Router), React e TypeScript a partir do template Editorial Oliva Premium. A página apresenta a nutrição clínica e esportiva — qualidade de vida e dieta acessível, "nutrição para a vida real" —, o processo de agendamento, respostas a dúvidas e o contato pelo WhatsApp. Atendimento em Anápolis/GO, conforme o perfil público dela.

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

- WhatsApp (62) 99277-9335 confirmado no link público da bio do Instagram (@naiananutrianapolis, botão "Whatsapp" -> wa.me/5562992779335); os CTAs apontam para esse número.
- Formação conforme bio e arte pública do perfil: graduada em Nutrição pela UFG (2009), pós-graduada em Nutrição Clínica pela UFG (2012) e em Nutrição Esportiva (2015); qualidade de vida e dieta acessível.
- CRN, endereço do consultório, modalidades (presencial/on-line) e valores não confirmados nas fontes públicas — não afirmados no site.
- Paleta extraída das artes e fotos públicas dela (verde profundo #2c4a3b, marfim e dourado) — interpretação visual.
- Monograma "NB" vetorial criado para este site (não é logo oficial); substituir pelo arquivo oficial se ela fornecer.
- Sem imagem OG por padrão (padrão do template); adicionar se solicitado.
- Confirmar com a profissional: CRN, endereço, modalidades, valores e textos antes da divulgação oficial.
