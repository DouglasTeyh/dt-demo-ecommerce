# Sela & Sola: e-commerce demo (projeto demonstrativo)

Loja **fictícia** de calçados artesanais de couro do Nordeste, construída como
demonstração de e-commerce completo em front-end estático. Marca, produtos,
preços, frete e pedidos são inventados e rotulados como demo na própria página.
Nenhuma venda, cobrança ou envio acontece aqui.

## Arquivos

- `index.html`: estrutura da página (hero, catálogo, ofício, guia de tamanhos, FAQ, modal de produto, sacola e checkout).
- `styles.css`: identidade areia / couro-caramelo / preto tinta, serifada Fraunces + Archivo, responsivo total, `prefers-reduced-motion`.
- `script.js`: catálogo, filtros, sacola, frete simulado e checkout, tudo no navegador.
- `README.md`: este arquivo.

Sem build: basta abrir `index.html` no navegador ou servir a pasta com qualquer
servidor estático (ex.: `python3 -m http.server` dentro da pasta).

## O que funciona de verdade (no front)

- Grade com **10 produtos** fictícios com foto (Unsplash, com texto alternativo).
- **Busca** por texto (ignora acentos), **filtro por categoria**, **filtro por
  tamanho** e **ordenação** (bancada, preço menor/maior, nome), com contagem de
  resultados e estado vazio com botão para limpar filtros.
- **Modal de produto** com descrição, material, sola, cor, escolha de tamanho
  obrigatória (com erro acessível) e quantidade.
- **Sacola lateral** com quantidades (+/−), remoção, subtotal e persistência em
  `localStorage`.
- **Frete simulado por CEP**: estima valor e prazo fictícios pelo primeiro
  dígito do CEP (região do país); grátis na simulação acima de R$ 499 de subtotal demo.
- **Checkout simulado** com validação de formulário, escolha de pagamento
  (Pix/cartão/boleto, sem digitar dados reais) e tela de confirmação com código
  de pedido `DEMO-XXXXX`. Nenhum dado sai da página.
- Acessibilidade: skip link, foco visível, diálogos com `role="dialog"`,
  fechamento com Esc, armadilha de foco, `aria-live` em resultados/sacola/toast,
  rótulos em todos os campos.
- Animação moderada com GSAP + ScrollTrigger via CDN, desligada quando o
  sistema pede movimento reduzido; a loja funciona mesmo sem o GSAP carregar.

## Direção de arte

Premium artesanal: papel areia, couro/caramelo, preto tinta, serifada elegante,
linha de costura tracejada como motivo gráfico, sombra seca de bancada, grade
editorial com ritmos e proporções de foto variados. Sem efeito genérico,
sem vidro fosco, sem emoji como ícone, sem depoimento ou número inventado.

## Observações

- Fotos ilustrativas do Unsplash (calçados/couro); não são fotos dos produtos fictícios.
- Preços sempre acompanhados de selo "preço demo" / "valor fictício".
- Para transformar em loja real seriam necessários catálogo, estoque, gateway
  de pagamento, cálculo de frete real e políticas de troca: fora do escopo da demo.
