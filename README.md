# Grupo Terapêutico AH/SD

Landing page do Grupo Terapêutico de Fortalecimento Emocional para Adultos com Altas Habilidades/Superdotação, conduzido pela neuropsicóloga Letícia Modafari.

Objetivo único da página: levar quem se reconhece no texto até o grupo do WhatsApp (ou ao WhatsApp direto da Letícia).

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript
- Tailwind CSS 4
- Componentes de interface do ReactBits (Aurora, Orb, SplitText, BlurText, SpotlightCard, TiltedCard, ScrollReveal, Magnet, ScrollVelocity, CountUp, AnimatedContent) copiados em `src/components/reactbits`
- Motion, GSAP, Lucide
- Vercel Analytics (sem cookies, eventos de clique no WhatsApp)

Não há banco de dados: a conversão acontece no WhatsApp.

## Rodar

```bash
npm install
npm run dev
```

Produção: `npm run build` e `npm start`.

## Onde mudar o conteúdo

Todo o texto, horários, links e perguntas frequentes ficam em `src/lib/site.ts`. As seções da página estão em `src/components/sections`.

## Identidade

Cores, fontes (Playfair Display e Montserrat) e o ícone (`public/marca.svg`, vetorizado a partir do ícone do site leticianeuropsi.com.br) seguem a identidade da Letícia.
