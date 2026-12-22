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

## Publicação

Automática via GitHub Actions (`.github/workflows/deploy.yml`): cada push na
`main` (ou disparo manual em Actions → Deploy GitHub Pages) roda `npm ci`,
builda com `NEXT_PUBLIC_SITE_URL=https://domfelipe96.github.io/portfolio-felipe`
e publica a pasta `out/` na branch `gh-pages`, que o GitHub Pages serve em
https://domfelipe96.github.io/portfolio-felipe/
