let contador = 0;

function addCarrinho(produto) {
  contador++;
  document.getElementById("contador").innerText = contador;
  alert(produto + " adicionado ao carrinho!");
}

function scrollToProdutos() {
  document.getElementById("produtos").scrollIntoView({
    behavior: "smooth"
  });
}