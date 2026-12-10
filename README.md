# Gemmo Combo

Jogo match-3 (estilo Candy Crush) em HTML5 canvas, arquivo único, com o mascote Gemmo, mundo de gemas e restauração do Palácio de Cristal.

- `index.html` — o jogo completo (imagens embutidas em base64); abra no navegador ou publique no GitHub Pages
- `icons/` — ícones do app
- `docs/` — prompts usados para gerar as imagens (mapas, fases, banners, palácio, ícone)

## Recursos
- 300+ fases em mapa contínuo, episódios de 15 fases; só o episódio atual fica visível
- Metas variadas: pontos, gemas, caixas, gelo, estrelas douradas, peças especiais
- Peças especiais (listrada, bomba, arco-íris), boosters (martelo, troca livre, +5 jogadas)
- Vidas (5, regeneram a cada 30 min), estrelas que restauram o Salão do Trono
- Sons sintetizados e música de fundo com botão para desligar

Debug: abra `index.html#debug`.

## Monetização (v62)
Economia pronta: moedas, loja, presente diário, vidas/jogadas por moedas ou anúncio premiado.
Tudo roda em **modo de teste** (`MONET.test=true` no index.html): anúncios e compras são simulados.
Para ligar de verdade, defina antes do jogo carregar:
- `window.GEMMO_ADS={showRewarded(cb){ /* mostra o vídeo e chama cb(true) ao concluir */ }}`
- `window.GEMMO_IAP={buy(id,cb){ /* id: c500,c1200,c3200,c7000,starter,noads; cb(true) se pago */ }}`

## Economia v67 (inspirada em Candy Crush / Royal Match)
- "+5 jogadas" com preço crescente na mesma fase: 50, 100, 150, 200 moedas.
- Cofrinho (+8 moedas por fase vencida, até 600; quebra por R$ 9,90), Passe do Gemmo mensal (30 passos, trilha grátis + premium R$ 14,90), vidas infinitas 30/60 min, oferta de boas-vindas de 48 h a partir da fase 6.
- Só anúncios premiados e opcionais (máx. 6 por dia). Sem anúncios forçados.
- Pacotes de moedas: R$ 4,99 a R$ 79,99. Tudo em modo de teste até ligar `GEMMO_ADS` / `GEMMO_IAP`.

## Estrutura (v69)
`index.html` (jogo, ~230 KB) + `assets.js` (imagens em base64) + `sounds.js` (sons). Páginas leves permitem que o WhatsApp gere o cartão de prévia.
Se mudar `assets.js` ou `sounds.js`, aumente o `?v=` nas tags `<script>` do index.html.
Para o Artifact de arquivo único: `python3 build_artifact.py saida.html`.

## Estatísticas (GoatCounter)
1. Crie a conta em goatcounter.com (o "code" vira CODIGO.goatcounter.com).
2. No index.html, preencha `const GC_CODE='CODIGO';` e suba. Vazio = nada é enviado.
3. Só conta em gemmo.com.br. Testes e o Artifact não entram.
Telas (Páginas): /tela/mapa, loja, passe, corrida, diario, sem-vidas, boas-vindas, backup.
Eventos: /jogo/fase-iniciada, /jogo/faixa-1-10 (progresso), /jogo/vitoria, /jogo/derrota, /jogo/martelo, /anuncio/pedido, /loja/compra/ID, /tutorial/NOME, /app/instalou.

## Idiomas (pt, en, es, de)
- `i18n.js` traduz as strings na entrada do DOM e do canvas; o código do jogo continua em português. Idioma = escolha salva (botão 🌐 no mapa e na abertura) ou idioma do celular; fora dos 4, inglês.
- Para adicionar/alterar textos: acrescentar `[pt, en, es, de]` no dicionário (fonte em i18n-src/, rode `python3 i18n-src/gen.py`) e subir `?v=` do i18n.js.
- A prévia do WhatsApp/Google (meta tags) continua em português, pois os robôs não executam JavaScript.

## Monetização (sem vendas)
O jogo **não vende nada**: `MONET.sell=false` remove pacotes de moedas, oferta inicial e preço do passe. A receita vem de:
- **Vídeos premiados** (`ADS.rewarded`): vida, moedas, impulsionadores, vidas infinitas 15 min, cofrinho, trilha Premium (2 vídeos), +5 jogadas na derrota, dobrar moedas na vitória, dobrar presente diário. Limite de 10 por dia (`ADCAP`).
- **Amigos**: convite por link (`?ref=`), +30 moedas por convite enviado (3 por dia) e bônus de boas-vindas para quem chega pelo link.
- Para ativar anúncios reais, defina `window.GEMMO_ADS={showRewarded(cb){...}}` (cb(true) quando o vídeo termina) e troque `MONET.test` para `false`.

### Play Store / anúncios (lembretes)
1. Declarar anúncios em "Conteúdo do app" e atualizar o formulário de Segurança dos dados.
2. A política de privacidade já cita anúncios; incluir consentimento LGPD para anúncios personalizados antes de ligar o provedor.
3. PWA/TWA usa AdSense for Games (regras e aprovação próprias); AdMob exige app nativo (Capacitor).
4. Anúncios não podem enganar nem atrapalhar o uso. Estratégia: pouca propaganda, só vídeos que o jogador escolhe.

### Versão 1 da Play Store: sem anúncios
`MONET.ads=false` (padrão): somem os vídeos premiados, a trilha Premium vem liberada, o cofrinho abre sem vídeo e a política de privacidade diz que não há anúncios. Para a v2: ligar um provedor real, `MONET.ads=true`, declarar anúncios no Play Console, atualizar a Segurança dos dados e a política de privacidade.
