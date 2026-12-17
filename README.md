# Golden Restaurante — sistema de entrega por distância

Projeto estático em HTML, CSS e JavaScript. O checkout agora permite entrega ou retirada e calcula a taxa de entrega pela distância da rota rodoviária.

## Como funciona

1. O cliente seleciona **Entrega**.
2. Informa nome, WhatsApp, CEP e endereço. O botão **Buscar CEP** usa o ViaCEP para preencher rua, bairro e cidade quando disponíveis.
3. O botão **Calcular taxa de entrega** localiza o endereço do Golden e o destino usando Photon/OpenStreetMap.
4. A rota de carro é consultada no OSRM. A distância retornada em quilômetros é multiplicada pela tarifa por km.
5. O checkout mostra subtotal, taxa e total e envia os dados do pedido ao WhatsApp do restaurante.
6. Na opção **Retirar no local**, não é cobrada taxa de entrega.

## Configuração obrigatória antes de publicar

Edite o objeto `CONFIG` no início de `script.js`:

- `whatsapp`: número oficial com código do país e DDD, somente números.
- `phoneDisplay`: telefone mostrado no site.
- `address`: endereço completo do restaurante (origem da rota).
- `hours`: horário de funcionamento.
- `deliveryPricePerKm`: preço cobrado por quilômetro rodoviário.

**Atenção:** `deliveryPricePerKm: 4.00` configura a tarifa do Golden em R$ 4,00 por quilômetro rodoviário. Para alterar futuramente, edite esse número no início de `script.js`. Não há entrega grátis nem taxa mínima configurada nesta versão.

## Serviços externos usados

- ViaCEP: consulta de CEP.
- Photon / OpenStreetMap: geocodificação de endereços.
- OSRM: cálculo de rota rodoviária e distância.

Esses serviços dependem de conexão com a internet, disponibilidade e políticas de uso dos respectivos provedores. Os serviços públicos são adequados para protótipo e baixo volume, mas **não oferecem SLA de produção**. Para operação comercial, recomenda-se contratar um provedor de mapas/rotas ou hospedar os serviços e fazer as chamadas por um backend próprio, protegendo limites, disponibilidade e custos.

O cálculo é uma estimativa da rota retornada pelo serviço de mapas. A equipe deve confirmar disponibilidade e condições de entrega antes de aceitar o pedido.

## Publicação

Publique `index.html`, `styles.css`, `script.js` e a pasta `assets` mantendo a estrutura. O projeto também referencia fotografias de produtos na pasta `images`; coloque nela as imagens correspondentes aos caminhos definidos no array `products`.

Para testar localmente, use um servidor local (por exemplo, Live Server no VS Code). Não é recomendado abrir diretamente por `file://` porque os serviços externos e recursos podem se comportar de forma diferente.

## Limitações desta versão

- O pedido é enviado por link do WhatsApp; não existe painel de pedidos ou banco de dados.
- A taxa por km está configurada no JavaScript, não em painel administrativo.
- Não há cálculo automático de prazo, rastreamento ou validação de área atendida.
- O endereço do restaurante precisa estar correto para que a origem da rota seja localizada.
