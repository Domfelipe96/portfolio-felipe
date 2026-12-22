# Portfólio — Felipe Domiciano de Menezes

Portfólio pessoal de Felipe Domiciano de Menezes, desenvolvedor front-end em São Paulo.

Construído do zero com Next.js, TypeScript e Tailwind CSS (página única responsiva com exportação estática): hero, sobre, projetos (Leaf Tech, Football Predict e o próprio DevFelipe), competências comprovadas, trajetória, certificados e contato.

## Rodar localmente

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # gera a versão estática em out/
npm run typecheck
```

LinkedIn: https://www.linkedin.com/in/domfelipe96/ · GitHub: https://github.com/Domfelipe96

Para a imagem de compartilhamento (OpenGraph/Twitter) resolver com a URL pública,
defina `NEXT_PUBLIC_SITE_URL` no build, ex.:
`NEXT_PUBLIC_SITE_URL=https://exemplo.com npm run build`

## SEO, Search Console e analytics (preparado, aguardando ativação)

- `sitemap.xml` e `robots.txt` são gerados no build (`app/sitemap.ts` e
  `app/robots.ts`) apontando para a URL oficial, e a página declara a URL
  canônica oficial nos metadados.
- **Google Search Console**: ao autorizar o acesso à conta Google, criar a
  propriedade de prefixo de URL `https://domfelipe96.github.io/portfolio-felipe/`,
  verificar pela meta tag definindo `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`
  com o código fornecido (variável do workflow de deploy) e enviar o sitemap
  `https://domfelipe96.github.io/portfolio-felipe/sitemap.xml`. Alternativa:
  arquivo HTML de verificação em `public/`.
- **Analytics**: integração preparada para o Cloudflare Web Analytics
  (gratuito, sem cookies e respeitando privacidade). Ao criar a conta/site
  no Cloudflare e aprovar, definir `NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN` com o
  token do site no workflow de deploy; sem token, nenhum script é carregado.

## Publicação

Automática via GitHub Actions (`.github/workflows/deploy.yml`): cada push na
`main` (ou disparo manual em Actions → Deploy GitHub Pages) roda `npm ci`,
builda com `NEXT_PUBLIC_SITE_URL=https://domfelipe96.github.io/portfolio-felipe`
e publica a pasta `out/` na branch `gh-pages`, que o GitHub Pages serve em
https://domfelipe96.github.io/portfolio-felipe/
