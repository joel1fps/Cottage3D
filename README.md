# Cottage 3D — v1.0.8

Site em Vue 3 + JavaScript para a Cottage 3D.

## Rodar localmente

```bash
npm install
npm run dev -- --host
```

## Build

```bash
npm run build
```

## Novidades v1.0.8

- **Under-page reveal na Home inteira:** Hero, manifesto, catálogo, experiência, personalizados e Instagram agora se sobrepõem em camadas. Ao rolar, o painel atual sobe/desaparece suavemente e revela o próximo por baixo. O comportamento também possui adaptação responsiva para celular.
- O texto e a seta **SCROLL DOWN** foram removidos do Hero.
- **Cursor magnético quadrado:** substitui a antiga bolha circular. O pequeno alvo quadrado gira durante a navegação e se encaixa/expande para o tamanho de áreas visuais marcadas, principalmente imagens e cards.
- **Add to basket:** ao adicionar uma peça ao orçamento, uma miniatura do produto voa em arco para o ícone de orçamento e o destino reage ao impacto.
- **Cards menores:** catálogo e seleção da Home ganharam densidade maior, com quatro colunas em telas grandes e duas em celulares.
- **Menu mobile Smooth Tabs:** o botão de três traços se transforma em X e o menu usa um indicador animado que desliza entre as rotas.
- **Loading Line Reveal:** a abertura começa escura, uma linha vertical cresce no centro e as duas metades se afastam para revelar o site.
- **Magnetic Filings** continua restrito ao topo da Home.
- A frase “Ideias deixam de ser apenas digitais...” continua com **typewriter em looping**.
- Mantidos: pixel curtain entre páginas, mega menu, Number Counter, WhatsApp, Instagram Skeleton Shimmer, transições de página, filtros com layout animation e galeria de produtos.

## Observação sobre Motion

A implementação usa `motion-v` e componentes próprios em Vue. Alguns exemplos visuais citados no Motion.dev pertencem ao Motion+, então os comportamentos equivalentes foram construídos localmente sem exigir uma licença Motion+ no projeto.


## v1.0.9 — navegação mobile
- Menu mobile redesenhado como sheet flutuante compacto, inspirado no Smooth Tabs do Motion.
- Indicador ativo animado com layoutId e spring.
- Setas emoji removidas e substituídas por ícones vetoriais.
- Menu agora é overlay fixo e não empurra/quebra o conteúdo da página.
- Desktop permanece inalterado.


## v1.0.11
- Novos produtos reais adicionados a partir das imagens fornecidas.
- WhatsApp de pedidos configurado para +55 86 9924-8167.
