## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Editorial — artigos do blog

Qualquer IA ou pessoa escrevendo/revisando artigos em `src/content/artigos/` deve seguir:

- **Voz:** português brasileiro, primeira pessoa do autor ("eu", "na minha prática"). O autor não é técnico de
  bancada: nada de posicionar o blog ou o autor como "de bancada". Instruções podem
  ir no imperativo; narração e regras práticas, em primeira pessoa.
  Nunca inventar casos ou medições do autor — usar o marcador `[SUA EXPERIÊNCIA AQUI]`.
- **Formatação:** listas com `-`; valores e grandezas em código com unidade separada por
  espaço (`12 V`, `0,44 W`); fórmulas em bloco `text`; links internos relativos
  (`/calculadoras/...`, `/artigos/<slug>`); sem H1 no corpo; sem caixa de resumo nem
  sumário manuais (o template gera a partir de `takeaways` e dos títulos `##`).
- **Frontmatter:** apenas os campos do schema em `src/content/config.ts`
  (`title`, `description`, `pubDate`, `category`, `readTime`, `author`, `tags`, `cover`,
  `draft`, `takeaways`). Nada de `heroImage`. Tags sem acento. `readTime` real
  (palavras ÷ 200). `takeaways` com 3 frases curtas. Rascunho não aprovado: `draft: true`.
- **Técnico:** diagnóstico por eliminação, sintoma ≠ causa, conta mostrada com números
  reais e margem prática; segurança antes de qualquer procedimento com rede/primário.
  Nunca incluir senhas técnicas, códigos de serviço/calibração ou manuais de fabricantes.
- O guia completo (para colar em qualquer IA) fica com o autor; este resumo é a referência
  rápida dentro do repositório.
