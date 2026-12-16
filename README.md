# Fernanda Ferreira — página de acesso exclusivo

Site estático, responsivo e pronto para deploy na Vercel.

## Personalização obrigatória antes de publicar

1. Coloque a foto de fundo enviada pela Fernanda em `public/images/fundo.jpg` (crie as pastas `public/images`).
2. Abra `script.js` e substitua:
   - `paymentUrl`: link real de pagamento.
   - `whatsappNumber`: número com DDI e DDD, somente números (ex.: `5511999999999`).
3. Confira preço, textos, direitos de uso das imagens e informações de contato.

## Publicar na Vercel

Importe este repositório na Vercel. Como é um site estático, não precisa de build command nem de framework preset. A pasta raiz é a própria raiz do projeto.

## Importante sobre pagamentos

O retorno à página ou o envio de um comprovante não confirma automaticamente que o pagamento foi recebido. A responsável deve conferir a transação na conta antes de liberar o conteúdo. Não use apenas uma captura de tela como confirmação.

## Estrutura

- `index.html`: conteúdo da página.
- `styles.css`: identidade visual verde, glassmorphism, responsividade e animações.
- `script.js`: links configuráveis de pagamento e WhatsApp.
- `public/images/fundo.jpg`: foto de fundo e base das prévias desfocadas.
