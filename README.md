# Portfólio — Leonardo Amaral

Landing page OnePage em **React 19 + Tailwind CSS v4 + Vite**, com menu hambúrguer no celular.

## Como rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a pasta dist/ para publicar
npm run preview  # testa o build localmente
```

## O que trocar antes de publicar

Tudo que muda fica em `src/data/`, sem mexer nos componentes:

| Arquivo | O que editar |
| --- | --- |
| `site.js` | WhatsApp, e-mail, links e foto (`photo`) |
| `projects.js` | Projetos, links e prints (`image`) |
| `content.js` | Serviços, preços (`[SEU PREÇO]`, `[SEU PRAZO]`), passos e textos |

- **Prints dos projetos:** salve a imagem em `public/projects/` e troque `image: null` por `image: './projects/nome.png'`.
- **Sua foto:** salve em `public/foto.jpg` e use `photo: './foto.jpg'` em `site.js`.

## Estrutura

```
src/
  components/   Header, Hero, Portfolio, Services, Process, About, Contact, Footer, ui
  data/         textos e links
  index.css     tokens do tema (cores e fontes) com @theme do Tailwind v4
```

## Cores e fontes

As cores ficam no bloco `@theme` de `src/index.css` e viram classes do Tailwind
(`bg-surface`, `text-muted`, `text-accent`...). Para trocar a cor de destaque,
altere só `--color-accent`.

## Publicar

O build usa `base: './'`, então a pasta `dist/` funciona em Vercel, Netlify ou
GitHub Pages sem ajuste extra.

O site publicado está disponível em:

**https://hangtime319.github.io/portfolio-leonardo/**

No GitHub, o deploy é feito pelo workflow `.github/workflows/deploy.yml` sempre
que houver um push na branch `main`. Em **Settings > Pages**, selecione
**GitHub Actions** como fonte do site. O workflow gera a pasta `dist/` e publica
seu conteúdo automaticamente.

O favicon está em `public/favicon.svg` e é referenciado no `index.html` com uma
versão na URL para evitar que o navegador mantenha uma versão antiga em cache.
