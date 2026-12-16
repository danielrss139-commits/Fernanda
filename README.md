# Fernanda Ferreira — página de acesso exclusivo

Landing page estática, responsiva e preparada para deploy pela integração GitHub + Vercel.

## Conteúdo e fluxo

- Uma única fotografia principal em `public/images/fundo.webp`.
- Layout adaptável a celulares e computadores.
- Oferta de acesso digital por pagamento único de R$ 24,90.
- Botão para copiar a chave Pix.
- Botão do WhatsApp para o número configurado, com mensagem pronta para o cliente anexar o comprovante.
- Aviso de que a chave Pix pertence a uma conta de terceiro e orientação para conferir o titular no aplicativo bancário.
- O recebimento deve ser confirmado manualmente antes de liberar o acesso. O site não verifica pagamentos automaticamente.

## Alterar dados

- Preço e textos: `index.html`.
- Chave Pix e número/mensagem do WhatsApp: `script.js`.
- Foto principal: substitua `public/images/fundo.webp` por outra imagem com o mesmo nome e formato.
- Identidade visual e responsividade: `styles.css`.

## Publicação

O projeto está integrado à Vercel e publica automaticamente quando há alterações na branch `main`. Não exige framework ou comando de build.

## Cuidados antes de divulgar

Confirme que Fernanda e o titular da conta Pix autorizaram o uso dos dados e da imagem. A chave Pix está em nome de terceiro: mantenha o aviso visível e confira a titularidade exibida pelo banco. Conteúdo destinado apenas a maiores de 18 anos.
