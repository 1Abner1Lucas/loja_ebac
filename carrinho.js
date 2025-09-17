function carregarCarrinho() {
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  let lista = document.getElementById("lista");
  let total = 0;

  lista.innerHTML = "";

  carrinho.forEach((item, i) => {
    lista.innerHTML += `<div class="item">${item.nome} - R$ ${item.preco},00</div>`;
    total += item.preco;
  });

  document.getElementById("total").innerText = "Total: R$ " + total + ",00";
}

function limparCarrinho() {
  localStorage.removeItem("carrinho");
  carregarCarrinho();
}

carregarCarrinho();
