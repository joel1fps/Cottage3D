# Cottage 3D

Site em Vue 3 + JavaScript para a Cottage 3D. Versão atual: **1.0.12** (ver `VERSAO-1.0.12.md`).

## Regras fixas do site

- **Aba do navegador:** mostra só `Cottage 3D`, em todas as páginas. Não acrescentar nome de página nem slogan. O texto vem de `siteConfig.name` (`src/config/site.js`), aplicado em `src/router/index.js`.
- **Sem preço no site:** todo produto exibe "Sob consulta". Preço aparece só nas artes do Instagram.
- **Ordem dos produtos:** produto novo entra sempre no **fim** da lista em `src/data/products.js`. O site mostra a lista ao contrário, então o mais novo aparece primeiro no catálogo e nas "Novidades" da home (6 mais recentes).
- **Mouse:** a setinha normal do mouse fica sempre visível; o círculo "ABRIR" só acompanha por cima.
- **WhatsApp:** +55 86 9 9926-7424, definido em `src/config/site.js`.
- **Página de erro:** `src/pages/NotFoundPage.vue` (dentro do site) e `public/404.html` (servida pela Vercel com status 404). Rota nova no `src/router/index.js` também precisa entrar nos `rewrites` do `vercel.json`.

## Rodar localmente

```bash
npm install
npm run dev -- --host
```

## Build

```bash
npm run build
```

## Novidades v1.0.7

- O antigo bloco gigante **SCROLL DOWN** foi removido. A Home agora usa um **footer reveal**: ao chegar no fim, o rodapé é revelado por baixo do conteúdo, no estilo da referência Motion.
- **Floating Target Cursor** agora funciona em toda a experiência desktop. Ele permanece como alvo durante a navegação e se expande ao entrar em links, botões, campos e áreas com `data-cursor`.
- **Magnetic Filings** foi movido para o topo da Home e existe somente no Hero da página Cottage 3D.
- A frase “Ideias deixam de ser apenas digitais...” agora usa **typewriter em looping**: digita, pausa, apaga e recomeça continuamente.
- Mantidas as funções das versões anteriores: pixel curtain, loading overlay, countdown, contador de itens, WhatsApp, catálogo, mega menu, Instagram shimmer e animações de scroll/layout.

## Observação sobre Motion

Alguns exemplos visuais citados no Motion.dev fazem parte do Motion+. O projeto mantém a linguagem e os comportamentos desejados com componentes próprios em Vue + `motion-v`, sem exigir token/licença Motion+.
