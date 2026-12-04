# Versão 1.0.12

## Aba do navegador
- A aba mostra só **Cottage 3D** em todas as páginas (antes: "Cottage 3D | Impressões 3D", "Catálogo | Cottage 3D" etc.).
- Ícone da aba com o logo (`public/favicon.ico`, `favicon-32.png`) e ícone para iPhone (`apple-touch-icon.png`).

## Página de erro
- Página 404 do site refeita: "Essa página não ganhou forma.", com botões para início, catálogo e WhatsApp.
- Nova `public/404.html` estática, no mesmo visual, que a Vercel entrega com status 404 para endereços inexistentes.
- `vercel.json`: só as rotas reais (`/catalogo`, `/personalizados`, `/sobre`, `/contato`, `/orcamento`, `/produto/:slug`) abrem o site; qualquer outro endereço cai na 404. Barra final é removida (`/catalogo/` → `/catalogo`) e os arquivos de `/assets` ganham cache longo.

## Catálogo
- WhatsApp atualizado para +55 86 9 9926-7424.
- Nova categoria **Natal**, com link no menu: Presépio com arco, Bandejas árvore de Natal, Sagrada Família de Natal, Feliz Natal decorativo e Trio natalino.
- Novos produtos: Mini Jesus (Religiosos), Porta-joia e Dispenser de algodão (Decoração), Chaveiro suporte de celular (Chaveiros), Porta-óculos para carro e Suporte de GPU (nova categoria **Utilidades**).

## Deploy na Vercel
Framework Vite; build `npm run build`; saída `dist`. O `vercel.json` na raiz já traz essa configuração.
Ao criar uma rota nova no `src/router/index.js`, acrescente-a também nos `rewrites` do `vercel.json`, senão ela abre a página 404.
