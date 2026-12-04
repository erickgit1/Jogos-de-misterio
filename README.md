# Silêncio na Estação · LP com checkout Cakto

Preço atual: R$ 29,90. Preço regular futuro informado: R$ 59,90.
Todos os botões de compra (`data-checkout`) levam, na mesma aba, a https://pay.cakto.com.br/ia83zhp.
Os parâmetros da URL do anúncio (utm_source, utm_campaign, src, sck…) são repassados automaticamente ao checkout.

## Esteira pós-compra (Cakto)
- Checkout principal: https://pay.cakto.com.br/ia83zhp (Silêncio na Estação, R$ 29,90) com order bump A Fita Desaparecida (R$ 12,99).
- Upsell: `upsell.html` → Pacote Mesa para Ninguém + O Último Hóspede (oferta pf95tb3, R$ 27,90).
- Downsell: `downsell.html` → O Último Hóspede (oferta ixta3vd, R$ 14,90).
- Final: `obrigado.html`.
- Os botões de 1 clique (Gerador de Upsell da Cakto) já estão nas páginas. Upsell recusado vai para downsell.html; aceite ou recusa do downsell vai para a área de membros.

## GitHub Pages
Envie o conteúdo ao repositório com index.html na raiz. Preserve a pasta images.
Em Settings → Pages, escolha Deploy from a branch, main, / (root) e salve.
Não exige instalação nem build. Arquivos e imagens usam caminhos relativos.
Ao alterar style.css ou app.js, aumente o `?v=` no index.html para quebrar o cache dos visitantes.

## Imagens
- `retrato-1..4.jpg`: retratos recortados e otimizados (substituem o retratos.png de 2,8 MB, que não é mais usado).
- `suspeitos.jpg`: versão otimizada da amostra (o .png original não é mais usado).
- `og.jpg`: imagem de pré-visualização ao compartilhar o link (WhatsApp, Instagram, Facebook).

## Antes dos anúncios
- Confira no checkout o preço de R$ 29,90 e o produto correto.
- Confirme na Cakto que a garantia está em 7 dias e que Pix e cartão estão ativos (a LP promete os dois).
- Página publicada: https://erickgit1.github.io/Jogos-de-misterio/ (se mudar de domínio, atualize `og:url` e `og:image`).
- Se quiser tráfego orgânico do Google, remova a meta tag `robots noindex,nofollow`.
- Faça uma compra de teste para verificar aprovação, e-mail e acesso aos arquivos.
O preço futuro da LP não altera automaticamente a oferta na Cakto.
Os PDFs completos não estão neste pacote; devem ser entregues pela plataforma.
