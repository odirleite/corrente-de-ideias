# Corrente de Ideias

Blog técnico de eletrônica de bancada — guias de diagnóstico, manutenção de equipamentos e calculadoras úteis, de técnico para técnico. Sem achismo.

Construído com [Astro](https://docs.astro.build) + Tailwind CSS (site estático, sem backend).

## Rodar localmente

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # gera ./dist
npm run preview  # pré-visualiza o build
```

## Estrutura

```text
src/
├── components/   Logo (elos sky+âmbar), ResistorMotif, ArticleCard
├── content/
│   ├── config.ts                     schema dos artigos (título, data, autor, tags, takeaways, draft…)
│   └── artigos/*.md                  guias de bancada em Markdown
├── layouts/
│   └── Layout.astro                  head/SEO, header sticky, footer
└── pages/
    ├── index.astro                   home: hero, calculadora em destaque, guias, autor
    ├── artigos/index.astro           listagem de guias
    ├── artigos/[slug].astro          artigo: resumo de bancada, TOC, relacionados
    ├── calculadoras/resistor.astro   calculadora de código de cores + dissipação
    └── rss.xml.ts                    feed RSS (requer PUBLIC_SITE_URL)
public/
├── favicon.svg                       símbolo de elos sobre fundo ink
└── og.svg                            imagem Open Graph padrão
```

## Identidade visual

- Tokens em `tailwind.config.mjs` (**Mix A** — mistura por papel, não por média):
  - base fria azul-esverdeada: `ink` `#0A1413`, `panel` `#12201E`, `edge` `#223632` (≈70% da página)
  - primário verde-água/PCB: `accent` `#43C6A5` (títulos em destaque, links, meta, 1º elo da logo)
  - âmbar comedido: `brandamber` `#F0A92E` (só CTA principal, 2º elo da logo, motivo do resistor, foco/seleção)
  - azul-aço residual: `codeblue` `#8FB8E8` (valores/código inline)
  - escala `slate` substituída por cinzas com leve tinta verde-azulada; `sky-300/400` viram hovers de link/botão
- Fontes: Plus Jakarta Sans (texto) + Fira Code (código/medidas).
- Símbolo: dois elos entrelaçados — *corrente* de ideias e corrente elétrica. O resistor com faixas é o motivo de marca das seções da calculadora.

## Publicar

Site estático: qualquer host de arquivos (`dist/` após `npm run build`), sem variáveis obrigatórias — exceto:

- `PUBLIC_SITE_URL=https://seu-dominio.com` — ativa URL canônica, Open Graph absoluto e o feed RSS (ver `.env.example`). Sem ela, o RSS responde 503 de propósito, em vez de publicar links inválidos.

## Backup pré-redesign

O estado anterior a este redesenho está preservado localmente (fora do repo):

- `../corrente-de-ideias-backup-pre-redesign-20261210/` (commit `e6fdb64`)
- `../corrente-de-ideias-backup-pre-redesign-20261210.tar.gz`
- Neste clone: branch/tag `backup/pre-redesign` / `backup-pre-redesign-20261210` apontando para `e6fdb64`.

Para voltar: `git checkout backup/pre-redesign` (ou descompactar o tarball).
