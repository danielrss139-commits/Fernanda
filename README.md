# Fernanda Ferreira — Exclusive

Landing page estática, responsiva e publicada pela integração GitHub + Vercel.

## Estrutura
- `index.html`: conteúdo, oferta, fotografia, logotipo Pix e WhatsApp.
- `styles.css`: sistema visual, glassmorphism, responsividade e animações.
- `script.js`: cópia da chave Pix, mensagem pronta do WhatsApp e animações de entrada.
- `images/fundo.webp`: fotografia principal.

## Dados comerciais
- Oferta: R$ 24,90, pagamento único.
- Pix: chave aleatória exibida na página.
- WhatsApp: (71) 99983-4282, com mensagem pronta para o envio do comprovante.

## Fluxo de compra
1. Cliente copia a chave Pix.
2. Cliente realiza o pagamento no aplicativo bancário.
3. Cliente abre o WhatsApp, anexa o comprovante e envia a mensagem.
4. Fernanda confere o recebimento na conta e envia o pacote.

O site não confirma pagamentos automaticamente. Não libere o conteúdo apenas com base em uma imagem de comprovante; confira a transação na conta recebedora. A chave Pix está vinculada a uma conta de terceiro; o aviso de titularidade deve permanecer visível.

## Foto e marca Pix
A foto é servida localmente em `/images/fundo.webp`. A assinatura Pix é carregada do SVG publicado no Wikimedia Commons, com autoria atribuída ao Banco Central do Brasil. O manual oficial recomenda preservar os arquivos originais da marca e não redesenhar ou aplicar efeitos ao símbolo.

## Segurança básica
A página é estática e não recebe dados de cartão, senhas ou outros dados bancários. O Pix e o telefone são dados públicos por intenção do próprio fluxo. O projeto adiciona cabeçalhos HTTP de segurança, política CSP restritiva e não usa bibliotecas JavaScript externas.

## Publicação
Projeto estático conectado à Vercel. Alterações na branch `main` geram deploy automático. Não exige framework nem comando de build.
