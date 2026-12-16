# Fernanda Ferreira — Exclusive

Landing page estática, responsiva e pronta para deploy pela integração GitHub + Vercel.

## Estrutura
- `index.html`: conteúdo, oferta, imagem, Pix e WhatsApp.
- `styles.css`: design system, glassmorphism, responsividade e animações.
- `script.js`: cópia da chave Pix, mensagem pronta do WhatsApp e animações de entrada.
- `images/fundo.webp`: fotografia principal utilizada no site.

## Dados comerciais atuais
- Oferta: R$ 24,90, pagamento único.
- Pix: chave aleatória já exibida na página.
- WhatsApp: (71) 99983-4282, com mensagem pronta para envio do comprovante.

## Fluxo de compra
1. Cliente copia a chave Pix.
2. Cliente efetua o pagamento no próprio aplicativo bancário.
3. Cliente abre o WhatsApp, anexa o comprovante e envia a mensagem.
4. Fernanda confere o recebimento e envia o pacote.

O site não confirma pagamentos automaticamente. Não libere o conteúdo apenas com base em uma imagem de comprovante; confira a transação na conta recebedora. A chave Pix está vinculada a uma conta de terceiro, portanto o aviso de titularidade deve permanecer visível.

## Imagem
A foto principal é servida em `/images/fundo.webp`. Preserve esse caminho ao substituir o arquivo. O site mantém a proporção original da imagem.

## Publicação
Projeto estático conectado à Vercel. As mudanças na branch `main` geram novo deploy automático. Não requer framework ou comando de build.

## Revisão visual
O layout utiliza verde-esmeralda, fundo verde profundo e champagne, com componentes glass, chips horizontais, botões padronizados, microinterações e suporte a `prefers-reduced-motion`.
