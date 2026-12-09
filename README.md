# AiProspera Financeiro — landing page de consultoria financeira

Landing page de uma consultoria de planejamento financeiro (marca **Primus**), feita pela AiProspera. Foco em apresentação dos serviços, SEO local e conversão para contato com consultor.

**Demo:** https://gsklukao.github.io/aiprospera-financeiro/

![Prévia da página](docs/preview.png)

## Stack

| Camada | Escolha |
| --- | --- |
| UI | React 19 + TypeScript |
| Build | Vite 8 |
| SEO | `react-helmet-async` (título e meta description por página) |
| Estilo | CSS puro: variáveis, glassmorphism, animações de entrada, layout responsivo |
| Qualidade | ESLint (typescript-eslint, react-hooks) |
| Deploy | GitHub Actions → GitHub Pages |

## Seções

- Cabeçalho fixo com navegação por âncoras e CTA "Falar com Consultor"
- Hero com chamada principal, dois CTAs e selo de experiência
- Grade de serviços (gestão de patrimônio, aposentadoria, proteção familiar, consultoria empresarial)
- Bloco de atendimento por região (`#contato`), destino de todos os CTAs
- Rodapé com links rápidos

## Rodando localmente

Requer Node 20+.

```bash
npm ci
npm run dev       # servidor de desenvolvimento
npm run lint      # ESLint
npm run build     # checagem de tipos + build de produção em dist/
npm run preview   # serve o build em http://localhost:4173/aiprospera-financeiro/
```

## Deploy

Cada push na `main` roda lint e build em [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) e publica `dist/` no GitHub Pages. Pull requests rodam só a validação.

O `base` em [`vite.config.ts`](vite.config.ts) é `/aiprospera-financeiro/`, o caminho do Pages. Para hospedar na raiz de um domínio, troque para `/`.

---

Feito por [AiProspera](https://github.com/gsklukao).
