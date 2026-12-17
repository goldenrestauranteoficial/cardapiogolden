/*
  CONFIGURAÇÃO DO RESTAURANTE
  1. Troque whatsapp pelo número oficial com código do país e DDD, somente números.
     Exemplo: 5581999999999
  2. Atualize endereço e horários.
  3. Edite os produtos e preços na lista abaixo.
*/
const CONFIG = {
  whatsapp: "5581998800628",
  phoneDisplay: "Nosso telefone para contato: (81) 998800628 Atendemos ligações e Whatsapp",
  address: "Av. Bernardo Vieira de Melo, 1204 - Piedade, Jaboatão dos Guararapes.",
  hours: "Abrimos de terça ao domingo das 08h às 22h30",
  // VALOR ILUSTRATIVO: confirme com o restaurante antes de publicar.
  deliveryPricePerKm: 2.00,
  // A rota é calculada em quilômetros rodoviários (OSRM/OpenStreetMap).
  geocodingCountry: "Brasil"
};

const products = [
  {id:1,name:"Ingresso Réveillon 2027",category:"eventos",description:"JANTAR COMPLETO INCLUSO. Tudo incluso no seu ingresso! Apenas as bebidas serão cobradas à parte. Estamos com as últimas vagas disponíveis! Garanta sua mesa e venha viver uma virada de ano inesquecível no Golden Beach!.",price:200.00,image:"images/anonovo2027.jfif", tag:"EVENTO RÉVEILLON GOLDEN"},
  {id:2,name:"Sopa de Carne com Legumes",category:"sopas",description:"Sopa deliciosa com carnes e legumes acompanhado com um pão na chapa.",price:18.00,image:"images/sopadecarnecomlegumes.jpg", tag:"SOPA QUENTINHA"},
  {id:2,name:"Pizza de Muçarela",category:"pizzastradicionais",description:"Muçarela e orégano.",price:39.90,image:"images/pizzademussarela.jfif",tag:"TRADICIONAL"},
  {id:3,name:"Pizza de Calabresa",category:"pizzastradicionais",description:"Muçarela, calabresa fatiada e orégano.",price:39.90,image:"images/pizzadecalabreza.jfif",tag:"TRADICIONAL"},
  {id:3,name:"Pizza Napolitana",category:"pizzastradicionais",description:"Muçarela, calabresa fatiada, cebola e orégano.",price:39.90,image:"images/pizzanapolitana.jfif",tag:"TRADICIONAL"},
  {id:5,name:"Pizza Marguerita",category:"pizzastradicionais",description:"Muçarela, tomate fresco, manjericão e molho especial.",price:39.90,image:"images/pizzademarguerita.jfif",tag:"TRADICIONAL"},
  {id:6,name:"Pizza Portuguesa",category:"pizzasespeciais",description:"Muçarela, presunto, ovos, cebola, pimentão e azeitonas.",price:48.90,image:"images/pizzaportuguesa.jfif",tag:"ESPECIAL"},
  {id:7,name:"Pizza Nordestina",category:"pizzasespeciais",description:"Carne de Sol, queijo coalho e catupiry.",price:48.90,image:"images/pizzanordestina.jfif",tag:"ESPECIAL"},
  {id:8,name:"Pizza de Bacon",category:"pizzasespeciais",description:"Muçarela e bacon.",price:48.90,image:"images/pizzadebacon.jfif",tag:"ESPECIAL"},
  {id:9,name:"Pizza de Frango com Catupiry",category:"pizzasespeciais",description:"Frango temperado, Catupiry, muçarela e orégano.",price:48.90,image:"images/pizzadefrangococatupiry.jfif", tag:"ESPECIAL"},
  {id:10,name:"Pizza Moda da Casa",category:"pizzasespeciais",description:"Todos os ingredientes das especiais: Bacon,(em maior quantidade), presunto, ovos, cebola, pimentão, azeitonas, carne de sol, queijo coalho e catupiry.",price:49.90,image:"images/pizzamodadacasa.jfif", tag:"ULTRA ESPECIAL"},
  {id:11,name:"Pizza de Chocolate",category:"pizzasdoces",description:"Chocolate ao leite com granulado.",price:45.00,image:"images/pizzadechocolate.jfif", tag:"DOCE"},
  {id:12,name:"Pizza Romeu e Julieta",category:"pizzasdoces",description:"Muçarela, goiabada e orégano.",price:45.00,image:"images/pizzaromeuejulieta.jfif", tag:"DOCE"},
  {id:13,name:"Pizza Cartola",category:"pizzasdoces",description:"Banana, queijo e canela.",price:45.00,image:"images/pizzacartola.jfif", tag:"DOCE"},
  {id:14,name:"Pizza Brotinho Tradicional",category:"pizzastradicionais",description:"Escolha seu sabor.",price:14.90,image:"images/pizzabrotinhotradicional.jfif", tag:"BROTINHO TRADICIONAL"},
  {id:15,name:"Pizza Brotinho Especial",category:"pizzasespeciais",description:"Escolha seu sabor especial.",price:18.90,image:"images/pizzabrotinhoespecial.jfif", tag:"BROTINHO ESPECIAL"},
  {id:16,name:"Pizza Brotinho Doce",category:"pizzasdoces",description:"Escolha seu sabor.",price:18.90,image:"images/pizzabrotinhodoce.jfif", tag:"BROTINHO DOCE"},
  {id:17,name:"Pizza Metade Tradicional",category:"pizzastradicionais",description:"Escolha seu sabor.",price:39.90,image:"images/pizzametadetradicional.jfif", tag:"METADE TRADICIONAL"},
  {id:18,name:"Pizza Metade Especial",category:"pizzasespeciais",description:"Escolha seu sabor.",price:48.90,image:"images/pizzametadeespecial.jfif", tag:"METADE ESPECIAL"},
  {id:19,name:"Café Preto",category:"manha",description:"Café preto coado.",price:5.00,image:"images/cafepreto.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:20,name:"Café com Leite",category:"manha",description:"Café com leite quentinho.",price:6.00,image:"images/cafecomleite.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:21,name:"Nescau Quente",category:"manha",description:"Achocolatado Nescau quentinho.",price:8.00,image:"images/nescauquente.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:22,name:"Pão com Ovo",category:"manha",description:"Pão com ovo, ótimo para matar a fome.",price:10.00 ,image:"images/paocomovo.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:23,name:"Pão com Ovo e Queijo",category:"manha",description:"Pão com ovo e queijo do jeito que você gosta.",price:12.00 ,image:"images/paocomovoequeijo.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:24,name:"Misto",category:"manha",description:"Famoso Misto quente.",price:12.00 ,image:"images/misto.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:25,name:"Americano",category:"manha",description:"O Internacional com ovo, queijo, alface e tomates.",price:15.00 ,image:"images/americano.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:26,name:"Sanduiche Golden",category:"manha",description:"O Sanduiche Especial da Casa com Carne de Sol, queijo e cebola.",price:20.00 ,image:"images/sanduichegolden.jfif", tag:"CAFÉ DA MANHÃ ESPECIAL"},
  {id:27,name:"Tapioca Simples",category:"manha",description:"Tapioca simples com manteiga.",price:10.00 ,image:"images/tapiocasimples.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:28,name:"Tapioca com Queijo",category:"manha",description:"Tapioca com queijo muçarela.",price:14.00 ,image:"images/tapiocacomqueijo.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:29,name:"Tapioca com Queijo e Carne de Sol",category:"manha",description:"Tapioca com queijo muçarela e Carne de Sol.",price:17.00 ,image:"images/tapiocacomqueijoecarnedesol.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:30,name:"Tapioca com Frango",category:"manha",description:"Tapioca com Frango Temperado.",price:17.00 ,image:"images/tapiocacomfrango.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:31,name:"Tapioca com Frango e Queijo",category:"manha",description:"Tapioca com Frango Temperado e queijo temperado.",price:17.00 ,image:"images/tapiocacomfragoequeijo.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:32,name:"Tapioca com Queijo e Ovo",category:"manha",description:"Tapioca com Queijo Muçarela e ovo.",price:15.00 ,image:"images/tapiocacomqueijoeovo.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:32,name:"Tapioca Misto",category:"manha",description:"Tapioca com Queijo Muçarela e Presunto.",price:15.00 ,image:"images/tapiocamista.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:33,name:"Cuscuz com Leite",category:"manha",description:"Combinação Deliciosa.",price:15.00 ,image:"images/cuscuzcomleite.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:34,name:"Cuscuz com Salsicha",category:"manha",description:"Combinação Rara.",price:15.00 ,image:"images/cuscuzcomsalsicha.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:35,name:"Cuscuz com Ovo",category:"manha",description:"Nosso Clássico Delicioso.",price:15.00 ,image:"images/cuscuzcomovo.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:36,name:"Cuscuz com Queijo",category:"manha",description:"Cuscuz com Queijo Muçarela.",price:15.00 ,image:"images/cuscuzcomqueijo.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:37,name:"Cuscuz com Carne de Sol e Queijo",category:"manha",description:"Carne de Sol e Queijo Muçarela.",price:18.00 ,image:"images/cuscuzcomcarnedesolequeijo.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:38,name:"Cuscuz com Carne de Sol, Queijo e Ovo",category:"manha",description:"Cuscuz bastante recheado.",price:20.00 ,image:"images/cuscuzcomcarnedesolequeijoeovo.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:39,name:"Cuscuz com Frango",category:"manha",description:"Cuscuz com Frango temperado.",price:18.00 ,image:"images/cuscuzcomfrango.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:40,name:"Cuscuz com Frango e Queijo",category:"manha",description:"Cuscuz com Frango temperado e Queijo Muçarela.",price:18.00 ,image:"images/cuscuzcomfrangoequeijo.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:41,name:"Omelete de Queijo",category:"manha",description:"Omelete com Queijo Muçarela.",price:17.00 ,image:"images/omeletedequeijo.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:42,name:"Omelete de Queijo e Presunto",category:"manha",description:"Omelete com Queijo Muçarela e Presunto.",price:20.00 ,image:"images/omeletedequeijoepresunto.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:43,name:"Omelete de Carne de Sol e Queijo",category:"manha",description:"Omelete com Carne de Sol Temperada e Queijo Muçarela.",price:23.00 ,image:"images/ometelecomcarnedesolequeijo.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:44,name:"Omelete de Frango e Queijo",category:"manha",description:"Omelete com Frango Temperado e Queijo Muçarela.",price:23.00 ,image:"images/omeletefrangocomqueijo.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:45,name:"Porção de Ovos Mexidos",category:"manha",description:"",price:6.00 ,image:"images/ovosmexidos.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:46,name:"Ovos Cozidos (Unidade)",category:"manha",description:"",price:4.00 ,image:"images/ovoscozido.jfif", tag:"CAFÉ DA MANHÃ"},
  {id:47,name:"Porção de Batatas Fritas",category:"petiscos",description:"Porção generosa de Batatas Fritas deliciosas.",price:28.90 ,image:"images/batatasfritas.jfif", tag:"PETISCOS"},
  {id:48,name:"Porção de Macaxeira Fritas",category:"petiscos",description:"Porção generosa de Macaxeiras Fritas deliciosas.",price:28.90 ,image:"images/macaxeirasfritas.jfif", tag:"PETISCOS"},
  {id:49,name:"Porção de Calabresas com Fritas",category:"petiscos",description:"Porção generosa de Calabresa com Fritas deliciosas.",price:50.00 ,image:"images/calabresacomfritas.jfif", tag:"PETISCOS"},
  {id:50,name:"Porção de Iscas de Frango",category:"petiscos",description:"Frango Temperado delicioso.",price:55.00 ,image:"images/iscadefrango.jfif", tag:"PETISCOS"},
  {id:51,name:"Porção de Frango à Passarinho",category:"petiscos",description:"Ótimo para acabar com a fome.",price:60.00 ,image:"images/frangopassarinho.jfif", tag:"PETISCOS"},
  {id:52,name:"Porção de Iscas de Tilápia",category:"petiscos",description:"Melhor Peixe da região.",price:70.00 ,image:"images/iscadetilapia.jfif", tag:"PETISCOS"},
  {id:53,name:"Porção de Carne de Sol com Fritas",category:"petiscos",description:"Tudo que o Nordeste tem para oferecer.",price:70.00 ,image:"images/carnedesolcomfritas.jfif", tag:"PETISCOS"},
  {id:54,name:"Porção de Camarão Água e Óleo (M)",category:"petiscos",description:"Porção de Camarão média.",price:45.00 ,image:"images/camaraom.jfif", tag:"PETISCOS"},
  {id:55,name:"Porção de Camarão Água e Óleo (G)",category:"petiscos",description:"Porção de Camarão grande.",price:65.00 ,image:"images/camaraog.jfif", tag:"PETISCOS"},
  {id:56,name:"Porção de Filé com Fritas (No Molho Madeira)",category:"petiscos",description:"Porção grande e incrivelmente deliciosa.",price:80.00 ,image:"images/filecomfritas.jfif", tag:"PETISCOS"},
  {id:57,name:"Porção de Pesticos Golden",category:"petiscos",description:"Porção grande e a mais recomendada.",price:95.00 ,image:"images/petiscosgolden.jfif", tag:"PETISCO ESPECIAL"},
  {id:58,name:"Porção de Pestico de Peixe",category:"petiscos",description:"Petisco de Peixe famozinho da praia.",price:100.00 ,image:"images/peixepetisco.jfif", tag:"PETISCOS"},
  {id:59,name:"Porção de Peixe Completo",category:"petiscos",description:"Especialidade da casa e o mais pedido.",price:120.00 ,image:"images/peixecompleto.jfif", tag:"PETISCOS"},
  {id:60,name:"Moqueca de Tilápia ao Molho de Camarão (Individual)",category:"petiscos",description:"Super recomendo para saborear o melhor do Nordeste para comer sozinho.",price:45.00 ,image:"images/moquecaindividual.jfif", tag:"PETISCOS"},
  {id:61,name:"Filé de Frango à Parmegiana",category:"almoço",description:"Prato Individual de Segunda à Sábado.",price:34.90 ,image:"images/parmegiana.jfif", tag:"ALMOÇO INDIVIDUAL"},
  {id:62,name:"Strogonoff de Frango",category:"almoço",description:"Prato Individual de Segunda à Sábado.",price:24.90 ,image:"images/strogonoffdefrango.jfif", tag:"ALMOÇO INDIVIDUAL"},
  {id:63,name:"Strogonoff de Carne",category:"almoço",description:"Prato Individual de Segunda à Sábado.",price:34.90 ,image:"images/strogonoffdecarne.jfif", tag:"ALMOÇO INDIVIDUAL"},
  {id:64,name:"Espaguete à Bolonhesa",category:"almoço",description:"Prato Individual de Segunda à Sábado.",price:29.90 ,image:"images/espaguetebolonhesa.jfif", tag:"ALMOÇO INDIVIDUAL"},
  {id:65,name:"Espaguete ao Molho Branco (Frango ou Carne)",category:"almoço",description:"Prato Individual de Segunda à Sábado.",price:29.90 ,image:"images/espaguetebranco.jfif", tag:"ALMOÇO INDIVIDUAL"},
  {id:66,name:"Camarão no Catupiry (Arroz e Batata Frita ou Batata Palha)",category:"almoço",description:"Prato Individual de Segunda à Sábado.",price:44.90 ,image:"images/camaraonocatupiry.jfif", tag:"ALMOÇO INDIVIDUAL"},
  {id:67,name:"Parmegiana de Frango Especial",category:"almoço",description:"Prato Exclusivo de Segunda à Sábado.",price:75.00 ,image:"images/parmegianadefrangogrande.jfif", tag:"EXCLUSIVO 2-3 PESSOAS"},
  {id:68,name:"Parmegiana de Carne Especial",category:"almoço",description:"Prato Exclusivo de Segunda à Sábado.",price:89.00 ,image:"images/parmegianadecarnegrande.jfif", tag:"EXCLUSIVO 2-3 PESSOAS"},
  {id:69,name:"Strogonoffe de Carne Especial (Serve duas Pessoas)",category:"almoço",description:"Prato Exclusivo de Segunda à Sábado.",price:59.00 ,image:"images/strogonoffedecarnegrande.jfif", tag:"EXCLUSIVO 2 PESSOAS"},
  {id:70,name:"Promoção Strogonoffe de Frango Especial (Serve duas Pessoas)",category:"almoço",description:"Prato Exclusivo de Segunda à Sábado.",price:55.00 ,image:"images/strogonoffedefrangogrande.jfif", tag:"PROMOÇÃO EXCLUSIVA"},
  {id:71,name:"Água sem Gás",category:"bebidas",description:"Sem marca específica.",price:6.00 ,image:"images/aguasemgas.jfif", tag:"BEBIDAS"},
  {id:72,name:"Água com Gás",category:"bebidas",description:"Sem marca específica.",price:6.00 ,image:"images/aguasemgas.jfif", tag:"BEBIDAS"},
  {id:73,name:"Água de Coco",category:"bebidas",description:"Bem Gelado e ótimo para acabar com o calor.",price:8.00 ,image:"images/aguadecoco.jfif", tag:"BEBIDAS"},
  {id:74,name:"Refrigerante Coca Cola Lata 350ml",category:"bebidas",description:"O refrigerante mais pedido do Brasil.",price:8.00 ,image:"images/cocacolalata.jfif", tag:"BEBIDAS"},
  {id:75,name:"Refrigerante Coca Cola Zero Lata 350ml",category:"bebidas",description:"O refrigerante Zero mais pedido do Brasil.",price:8.00 ,image:"images/cocacolalata.jfif", tag:"BEBIDAS"},
  {id:76,name:"Refrigerante Guaraná Antarctica Lata 350ml",category:"bebidas",description:"O refrigerante do Brasil.",price:8.00 ,image:"images/guaranaantartica.jfif", tag:"BEBIDAS"},
  {id:77,name:"Refrigerante Guaraná Antarctica Zero Lata 350ml",category:"bebidas",description:"O refrigerante Zero do Brasil.",price:8.00 ,image:"images/guaranaantartica.jfif", tag:"BEBIDAS"},
  {id:78,name:"Refrigerante Coca Cola 1LT",category:"bebidas",description:"O refrigerante mais famoso do Brasil.",price:15.00 ,image:"images/cocacolalitro.jfif", tag:"BEBIDAS"},
  {id:79,name:"Refrigerante Coca Cola Zero 1LT",category:"bebidas",description:"O refrigerante Zero mais famoso do Brasil.",price:15.00 ,image:"images/cocacolalitro.jfif", tag:"BEBIDAS"},
  {id:80,name:"Refrigerante Antarctica 1LT",category:"bebidas",description:"O refrigerante do Brasil.",price:15.00 ,image:"images/antarticazerolitro.jfif", tag:"BEBIDAS"},
  {id:81,name:"Refrigerante Antarctica Zero 1LT",category:"bebidas",description:"O refrigerante Zero do Brasil.",price:15.00 ,image:"images/antarticazerolitro.jfif", tag:"BEBIDAS"},
  {id:82,name:"Cerveja Latão Brahma Chopp 473ml",category:"bebidas",description:"Refresca até pensamento.",price:10.00 ,image:"images/brahma.jfif", tag:"BEBIDA ALCOÓLICA"},
  {id:83,name:"Cerveja Latão Brahma Chopp Zero 473ml",category:"bebidas",description:"Refresca até pensamento, mas zero.",price:10.00 ,image:"images/brahma.jfif", tag:"BEBIDA ALCOÓLICA"},
  {id:84,name:"Cerveja Lata Heineken 350ml",category:"bebidas",description:"Por um Mundo Mais Leve.",price:10.00 ,image:"images/heineken.jfif", tag:"BEBIDA ALCOÓLICA"},
  {id:85,name:"Cerveja Lata Heineken Zero 350ml",category:"bebidas",description:"Por um Mundo Mais Leve, e ainda zero.",price:10.00 ,image:"images/heineken.jfif", tag:"BEBIDA ALCOÓLICA"},
  {id:86,name:"Caipirinha de Limão (Cachaça)",category:"drinks",description:"Depois que provar não vai querer parar.",price:20.00 ,image:"images/caipirinha.jfif", tag:"DRINK"},
  {id:87,name:"Caipiroska de Limão (Vodka)",category:"drinks",description:"Depois que provar não vai querer parar.",price:20.00 ,image:"images/caipirinha.jfif", tag:"DRINK"},
  {id:88,name:"Caipiroska de Morango (Vodka)",category:"drinks",description:"Depois que provar não vai querer parar.",price:20.00 ,image:"images/caipiroskamorango.jfif", tag:"DRINK"},
  {id:89,name:"Caipiroska de Morango e Leite Condensado (Vodka)",category:"drinks",description:"Depois que provar não vai querer parar.",price:25.00 ,image:"images/caipiroskamorangoeleitecondensado.jfif", tag:"DRINK"},
  {id:90,name:"Caipiroska de Abacaxi (Vodka)",category:"drinks",description:"Depois que provar não vai querer parar.",price:20.00 ,image:"images/caipiroskaabacaxi.jfif", tag:"DRINK"},
  {id:91,name:"Caipiroska de Abacaxi e Leite Condensado (Vodka)",category:"drinks",description:"Depois que provar não vai querer parar.",price:25.00 ,image:"images/caipiroskaabacaxieleitecondensado.jfif", tag:"DRINK"},
  {id:92,name:"Caipiroska de Maracujá (Vodka)",category:"drinks",description:"Depois que provar não vai querer parar.",price:20.00 ,image:"images/caipiroskamaracuja.jfif", tag:"DRINK"},
  {id:93,name:"Caipiroska de Maracujá e Leite Condensado (Vodka)",category:"drinks",description:"Depois que provar não vai querer parar.",price:25.00 ,image:"images/caipiroskamaracujaeleitecondensado.jfif", tag:"DRINK"},
  {id:94,name:"Caipiroska de Morango e Leite Condensado sem Alcoól",category:"drinks",description:"Depois que provar não vai querer parar e ainda sem alcoól.",price:25.00 ,image:"images/caipiroskamorangoeleitecondensado.jfif", tag:"DRINK SEM ALCOÓL"},
  {id:95,name:"Caipiroska de Abacaxi e Leite Condensado sem Alcoól",category:"drinks",description:"Depois que provar não vai querer parar e ainda sem alcoól.",price:25.00 ,image:"images/caipiroskaabacaxieleitecondensado.jfif", tag:"DRINK SEM ALCOÓL"},
  {id:96,name:"Caipiroska de Maracujá e Leite Condensado sem Alcoól",category:"drinks",description:"Depois que provar não vai querer parar e ainda sem alcoól.",price:25.00 ,image:"images/caipiroskamaracujaeleitecondensado.jfif", tag:"DRINK SEM ALCOÓL"},
  {id:96,name:"Combo Pizza Calabresa + Refrigerante 1LT",category:"combos",description:"Combo promocional de uma pizza tradicional de Calabreza e um Refrigerante de 1LT.",price:49.99 ,image:"images/combopizzaerefri.jfif", tag:"COMBO TRADICIONAL"},

];

// Garante identificadores únicos. A lista original continha IDs repetidos.
products.forEach((product, index) => { product.id = index + 1; });

const money = value => value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
let cart = [];
let activeCategory = "todos";
let deliveryQuote = null;
let deliveryRequestInProgress = false;

const menuGrid = document.getElementById("menuGrid");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const toast = document.getElementById("toast");

function renderProducts(){
  const visible = products.filter(p => activeCategory === "todos" || p.category === activeCategory);
  menuGrid.innerHTML = visible.map(p => `
    <article class="menu-card">
      <div class="menu-photo" style="background-image:url('${p.image}')"><span class="menu-tag">${p.tag}</span></div>
      <div class="menu-info">
        <h3>${p.name}</h3><p>${p.description}</p>
        <div class="menu-bottom"><span class="price">${money(p.price)}</span>
          <button class="add-btn" data-add="${p.id}" aria-label="Adicionar ${p.name} ao carrinho">+</button>
        </div>
      </div>
    </article>`).join("");
  menuGrid.querySelectorAll("[data-add]").forEach(button => button.addEventListener("click",()=>addToCart(Number(button.dataset.add))));
}

function addToCart(id){
  const product = products.find(p=>p.id===id);
  const found = cart.find(item=>item.id===id);
  if(found) found.quantity++; else cart.push({...product,quantity:1});
  renderCart(); showToast(`${product.name} adicionado ao pedido`);
}
function changeQuantity(id,delta){
  const item=cart.find(p=>p.id===id);
  if(!item)return;
  item.quantity+=delta;
  if(item.quantity<=0)cart=cart.filter(p=>p.id!==id);
  renderCart();
}
function getProductsSubtotal(){
  return cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
}
function getFulfillment(){
  return document.querySelector('input[name="fulfillment"]:checked')?.value || "delivery";
}
function invalidateDeliveryQuote(){
  deliveryQuote = null;
  updateCartTotals();
  const status = document.getElementById("deliveryStatus");
  if(status){status.textContent="Endereço alterado. Calcule novamente a taxa de entrega.";status.className="delivery-status";}
}
function updateCartTotals(){
  const subtotal = getProductsSubtotal();
  const pickup = getFulfillment() === "pickup";
  const fee = pickup ? 0 : (deliveryQuote ? deliveryQuote.fee : null);
  document.getElementById("productsSubtotal").textContent=money(subtotal);
  document.getElementById("deliveryFee").textContent=fee === null ? "A calcular" : money(fee);
  document.getElementById("cartTotal").textContent=money(subtotal + (fee || 0));
}
function renderCart(){
  const count=cart.reduce((sum,item)=>sum+item.quantity,0);
  document.getElementById("cartCount").textContent=count;
  const container=document.getElementById("cartItems");
  if(!cart.length){
    container.innerHTML='<div class="empty-cart"><span>🛒</span><p>Seu carrinho está vazio.</p><small>Adicione seus favoritos do cardápio.</small></div>';
    updateCartTotals();
    return;
  }
  container.innerHTML=cart.map(item=>`
    <div class="cart-line">
      <div><h4>${item.name}</h4><small>${money(item.price)} cada</small></div>
      <div class="cart-line-right"><strong>${money(item.price*item.quantity)}</strong>
        <div class="qty-control">
          <button data-change="${item.id}" data-delta="-1" aria-label="Diminuir">−</button>
          <span>${item.quantity}</span>
          <button data-change="${item.id}" data-delta="1" aria-label="Aumentar">+</button>
        </div>
      </div>
    </div>`).join("");
  container.querySelectorAll("[data-change]").forEach(btn=>btn.addEventListener("click",()=>changeQuantity(Number(btn.dataset.change),Number(btn.dataset.delta))));
  updateCartTotals();
}

function setDeliveryStatus(message, type=""){
  const status=document.getElementById("deliveryStatus");
  status.textContent=message;
  status.className=`delivery-status ${type}`.trim();
}
function getDeliveryAddress(){
  const value=id=>document.getElementById(id).value.trim();
  return {
    name:value("customerName"), phone:value("customerPhone"), cep:value("deliveryCep"),
    street:value("deliveryStreet"), number:value("deliveryNumber"),
    complement:value("deliveryComplement"), neighborhood:value("deliveryNeighborhood"),
    city:value("deliveryCity"), reference:value("deliveryReference")
  };
}
function addressQuery(address){
  return [address.street,address.number,address.neighborhood,address.city,"Pernambuco","Brasil"].filter(Boolean).join(", ");
}
async function geocodeAddress(query){
  // Usa dois provedores em sequência: se um estiver indisponível ou limitar
  // requisições, tenta o segundo antes de informar falha ao cliente.
  const providers = [
    async () => {
      const url=`https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=5&lang=pt`;
      const response=await fetch(url,{headers:{"Accept":"application/json"}});
      if(!response.ok) throw new Error(`Photon HTTP ${response.status}`);
      const data=await response.json();
      const feature=data.features?.find(item=>item.geometry?.coordinates);
      if(!feature) throw new Error("Endereço não encontrado no Photon");
      const [longitude,latitude]=feature.geometry.coordinates;
      return {longitude,latitude};
    },
    async () => {
      const url=`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&countrycodes=br&accept-language=pt-BR&q=${encodeURIComponent(query)}`;
      const response=await fetch(url,{headers:{"Accept":"application/json"}});
      if(!response.ok) throw new Error(`Nominatim HTTP ${response.status}`);
      const results=await response.json();
      const result=results.find(item=>item.lat && item.lon);
      if(!result) throw new Error("Endereço não encontrado no Nominatim");
      return {longitude:Number(result.lon),latitude:Number(result.lat)};
    }
  ];
  let lastError;
  for(const provider of providers){
    try{return await provider();}catch(error){lastError=error;}
  }
  console.error("Falha nos serviços de geocodificação:",lastError);
  throw new Error("Não conseguimos localizar esse endereço agora. Confira rua, número, bairro, cidade e CEP e tente novamente em alguns instantes.");
}
async function calculateDelivery(){
  if(deliveryRequestInProgress) return;
  const address=getDeliveryAddress();
  const required=["name","phone","street","number","neighborhood","city"];
  if(required.some(key=>!address[key])){
    setDeliveryStatus("Preencha nome, WhatsApp, rua, número, bairro e cidade.","error");
    return;
  }
  if(!/^\d{8}$/.test(address.cep.replace(/\D/g,""))){
    setDeliveryStatus("Informe um CEP válido com 8 números.","error");
    return;
  }
  if(!Number.isFinite(CONFIG.deliveryPricePerKm) || CONFIG.deliveryPricePerKm <= 0){
    setDeliveryStatus("A tarifa por quilômetro ainda não foi configurada pelo restaurante.","error");
    return;
  }
  deliveryRequestInProgress=true;
  const button=document.getElementById("calculateDelivery");
  button.disabled=true;button.textContent="Calculando rota...";
  setDeliveryStatus("Localizando o Golden e o endereço informado...");
  try{
    const [origin,destination]=await Promise.all([
      geocodeAddress(`${CONFIG.address}, Jaboatão dos Guararapes, Pernambuco, Brasil`),
      geocodeAddress(addressQuery(address))
    ]);
    setDeliveryStatus("Calculando a distância pela rota rodoviária...");
    const routeUrl=`https://router.project-osrm.org/route/v1/driving/${origin.longitude},${origin.latitude};${destination.longitude},${destination.latitude}?overview=false&alternatives=false&steps=false`;
    const routeResponse=await fetch(routeUrl);
    if(!routeResponse.ok) throw new Error("O serviço de rotas está indisponível. Tente novamente mais tarde.");
    const routeData=await routeResponse.json();
    const route=routeData.routes?.[0];
    if(routeData.code!=="Ok" || !route) throw new Error("Não foi possível calcular uma rota de carro para esse endereço.");
    const distanceKm=route.distance/1000;
    const fee=Math.round(distanceKm*CONFIG.deliveryPricePerKm*100)/100;
    deliveryQuote={distanceKm,fee,addressKey:addressQuery(address),calculatedAt:Date.now()};
    updateCartTotals();
    setDeliveryStatus(`Distância pela rota: ${distanceKm.toLocaleString("pt-BR",{maximumFractionDigits:1})} km. Taxa: ${money(fee)} (R$ ${CONFIG.deliveryPricePerKm.toFixed(2).replace(".",",")} por km).`,"success");
  }catch(error){
    deliveryQuote=null;updateCartTotals();
    setDeliveryStatus(error.message || "Erro ao calcular a entrega. Confira o endereço e tente novamente.","error");
  }finally{
    deliveryRequestInProgress=false;button.disabled=false;button.textContent="Calcular taxa de entrega";
  }
}
async function lookupPostalCode(){
  const cep=document.getElementById("deliveryCep").value.replace(/\D/g,"");
  if(!/^\d{8}$/.test(cep)){setDeliveryStatus("Digite um CEP válido com 8 números.","error");return;}
  const button=document.getElementById("lookupCep");
  button.disabled=true;button.textContent="Buscando...";
  try{
    const response=await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    if(!response.ok) throw new Error("Serviço de CEP indisponível.");
    const data=await response.json();
    if(data.erro) throw new Error("CEP não encontrado.");
    document.getElementById("deliveryStreet").value=data.logradouro || "";
    document.getElementById("deliveryNeighborhood").value=data.bairro || "";
    document.getElementById("deliveryCity").value=data.localidade || "";
    invalidateDeliveryQuote();
    setDeliveryStatus("CEP localizado. Complete o número e confira o endereço.","success");
  }catch(error){setDeliveryStatus(error.message,"error");}
  finally{button.disabled=false;button.textContent="Buscar CEP";}
}
function checkout(){
  if(!cart.length){showToast("Adicione pelo menos um produto ao pedido.");return;}
  const subtotal=getProductsSubtotal();
  const fulfillment=getFulfillment();
  let deliveryDetails="";
  let fee=0;
  if(fulfillment==="delivery"){
    const address=getDeliveryAddress();
    const currentKey=addressQuery(address);
    if(!address.name || !address.phone || !address.street || !address.number || !address.neighborhood || !address.city){
      setDeliveryStatus("Preencha os dados obrigatórios para entrega.","error");return;
    }
    if(!deliveryQuote || deliveryQuote.addressKey!==currentKey){
      setDeliveryStatus("Calcule a taxa de entrega para este endereço antes de finalizar.","error");return;
    }
    fee=deliveryQuote.fee;
    deliveryDetails=`\n*ENTREGA*\nCliente: ${address.name}\nWhatsApp: ${address.phone}\nEndereço: ${address.street}, ${address.number} - ${address.neighborhood}, ${address.city}\nCEP: ${address.cep}\nComplemento: ${address.complement || "Não informado"}\nReferência: ${address.reference || "Não informado"}\nDistância pela rota: ${deliveryQuote.distanceKm.toLocaleString("pt-BR",{maximumFractionDigits:1})} km\nTaxa de entrega: ${money(fee)}`;
  }else{
    deliveryDetails="\n*RETIRADA NO RESTAURANTE*\nSem taxa de entrega.";
  }
  const lines=cart.map(item=>`• ${item.quantity}x ${item.name} — ${money(item.price*item.quantity)}`).join("\n");
  const total=subtotal+fee;
  const message=`Olá, Golden Restaurante! Gostaria de fazer um pedido:\n\n${lines}${deliveryDetails}\n\nSubtotal: ${money(subtotal)}\nTaxa: ${money(fee)}\n*Total: ${money(total)}*\n\nPor favor, confirmem a disponibilidade e o prazo do pedido.`;
  window.open(whatsappUrl(message),"_blank","noopener");
}

function openCart(){
  cartDrawer.classList.add("open");cartBackdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
}
function closeCart(){
  cartDrawer.classList.remove("open");cartBackdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden","true");document.body.style.overflow="";
}
function showToast(message){
  toast.textContent=message;toast.classList.add("show");
  clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2300);
}
function whatsappUrl(message){
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll(".category-tab").forEach(tab=>tab.addEventListener("click",()=>{
  document.querySelectorAll(".category-tab").forEach(t=>t.classList.remove("active"));
  tab.classList.add("active");activeCategory=tab.dataset.category;renderProducts();
}));
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
cartBackdrop.addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",checkout);
document.getElementById("calculateDelivery").addEventListener("click",calculateDelivery);
document.getElementById("lookupCep").addEventListener("click",lookupPostalCode);
document.querySelectorAll('input[name="fulfillment"]').forEach(input=>input.addEventListener("change",()=>{
  const isDelivery=getFulfillment()==="delivery";
  document.getElementById("deliveryFields").hidden=!isDelivery;
  if(isDelivery) invalidateDeliveryQuote();
  else updateCartTotals();
}));
["customerName","customerPhone","deliveryCep","deliveryStreet","deliveryNumber","deliveryNeighborhood","deliveryCity"].forEach(id=>{
  document.getElementById(id).addEventListener("input",()=>{if(getFulfillment()==="delivery") invalidateDeliveryQuote();});
});
document.getElementById("contactWhatsapp").href=whatsappUrl("Olá, Golden Restaurante! Gostaria de mais informações.");
document.getElementById("phoneDisplay").textContent=CONFIG.phoneDisplay;
document.getElementById("addressDisplay").textContent=CONFIG.address;
document.getElementById("hoursDisplay").textContent=CONFIG.hours;
document.getElementById("year").textContent=new Date().getFullYear();

const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{
  const opened=mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(opened));
});
mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");
}));

renderProducts();
renderCart();
