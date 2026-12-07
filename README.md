# DevMatth — portfólio e WebCV

Site de [devmatth.netlify.app](https://devmatth.netlify.app) em React + Vite + Tailwind, PT/EN.

- `/` portfólio web (projetos com prints, ferramentas, todos os repositórios)
- `/cv/` WebCV, pronto para enviar por link ou baixar em PDF

Conteúdo: edite `src/data.ts`. Prints: `public/prints/<slug>.png` e `<slug>-m.png` (celular).
Lista de repositórios: `src/repos.json` (gerada com `gh repo list`).

```bash
npm install
npm run dev
```

Deploy automático no Netlify a cada push na `master`/`main`.
