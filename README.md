# Silêncio na Estação · LP com checkout Kiwify

Preço atual: R$ 29,90. Preço regular futuro informado: R$ 59,90.
Todos os botões de compra (`data-checkout`) levam, na mesma aba, a https://pay.kiwify.com.br/8L6KHYg.
Os parâmetros da URL do anúncio (utm_source, utm_campaign, src, sck…) são repassados automaticamente ao checkout.

## Roleta de oferta (roleta.js / roleta.css)
Ao clicar em qualquer botão de compra (`data-checkout="kiwify"`), abre a roleta que libera o Caso 020 "A Fita Desaparecida" por +R$ 12,99 (combo R$ 42,89), com prazo de 5 minutos.
O checkout do combo fica em `checkoutDoisCasos`, no topo do roleta.js. "Continuar só com Silêncio na Estação" leva ao checkout principal.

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
- Confirme na Kiwify que a garantia está em 7 dias e que Pix e cartão estão ativos (a LP promete os dois).
- Troque `og:image` por um endereço absoluto (ex.: https://SEU-USUARIO.github.io/REPO/images/og.jpg) para a prévia aparecer no WhatsApp.
- Se quiser tráfego orgânico do Google, remova a meta tag `robots noindex,nofollow`.
- Faça uma compra de teste para verificar aprovação, e-mail e acesso aos arquivos.
O preço futuro da LP não altera automaticamente a oferta na Kiwify.
Os PDFs completos não estão neste pacote; devem ser entregues pela plataforma.
