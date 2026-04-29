// ========================================
// B.1 - BASE DE DADOS
// ========================================

const data = {
  produtos: [
    { id: 1, nome: "iPhone 13", preco: 4500, categoria: "Celulares", imagem: "", descricao: "Smartphone Apple", emEstoque: true },
    { id: 2, nome: "Galaxy S22", preco: 3500, categoria: "Celulares", imagem: "", descricao: "Samsung topo de linha", emEstoque: true },
    { id: 3, nome: "Notebook Dell", preco: 5500, categoria: "Notebooks", imagem: "", descricao: "Notebook potente", emEstoque: false },
    { id: 4, nome: "MacBook Air", preco: 8000, categoria: "Notebooks", imagem: "", descricao: "Notebook Apple", emEstoque: true },
    { id: 5, nome: "Headset Gamer", preco: 300, categoria: "Acessórios", imagem: "", descricao: "Headset RGB", emEstoque: true },
    { id: 6, nome: "Mouse Gamer", preco: 150, categoria: "Acessórios", imagem: "", descricao: "Mouse preciso", emEstoque: true },
    { id: 7, nome: "PlayStation 5", preco: 4500, categoria: "Games", imagem: "", descricao: "Console Sony", emEstoque: false },
    { id: 8, nome: "Xbox Series X", preco: 4200, categoria: "Games", imagem: "", descricao: "Console Microsoft", emEstoque: true }
  ]
};


// ========================================
// B.2 - SELEÇÃO DOM
// ========================================

const productList = document.getElementById("product-list");
const productDetails = document.getElementById("product-details");

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");


// ========================================
// B.3 - FUNÇÕES
// ========================================

function formatPrice(preco) {
  return "R$ " + preco.toFixed(2);
}

function createProductCard(produto) {
  const card = document.createElement("div");
  card.setAttribute("data-id", produto.id);
  card.classList.add("card");

  card.style.padding = "10px";

  const nome = document.createElement("h3");
  nome.classList.add("card-title");
  nome.textContent = produto.nome;

  const preco = document.createElement("p");
  preco.textContent = formatPrice(produto.preco);

  const categoria = document.createElement("p");
  categoria.textContent = produto.categoria;

  const btnDetails = document.createElement("button");
  btnDetails.textContent = "Ver detalhes";

  const btnHighlight = document.createElement("button");
  btnHighlight.textContent = "Destacar";

  btnDetails.addEventListener("click", () => {
    showProductDetails(produto);
  });

  btnHighlight.addEventListener("click", () => {
    card.classList.toggle("highlight");
  });

  card.appendChild(nome);
  card.appendChild(preco);
  card.appendChild(categoria);
  card.appendChild(btnDetails);
  card.appendChild(btnHighlight);

  return card;
}

function renderProducts(produtos) {
  productList.innerHTML = "";

  produtos.forEach(prod => {
    const card = createProductCard(prod);
    productList.appendChild(card);
  });

  const cards = document.querySelectorAll(".card");
  cards.forEach(card => {
    console.log("Card ID:", card.getAttribute("data-id"));
  });
}

function renderCategories() {
  categorySelect.innerHTML = '<option value="Todas">Todas</option>';

  const categorias = [...new Set(data.produtos.map(p => p.categoria))];

  categorias.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categorySelect.appendChild(option);
  });
}

function showProductDetails(produto) {
  productDetails.innerHTML = `
    <h2>${produto.nome}</h2>
    <p><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>
    <p><strong>Categoria:</strong> ${produto.categoria}</p>
    <p><strong>Estoque:</strong> ${produto.emEstoque ? "Disponível" : "Indisponível"}</p>
    <p>${produto.descricao}</p>
  `;
}

function filterProducts() {
  const texto = searchInput.value.toLowerCase();
  const categoria = categorySelect.value;

  return data.produtos.filter(p => {
    const matchNome = p.nome.toLowerCase().includes(texto);
    const matchCategoria = categoria === "Todas" || p.categoria === categoria;
    return matchNome && matchCategoria;
  });
}


// ========================================
// B.4 - EVENTOS
// ========================================

searchInput.addEventListener("input", () => {
  renderProducts(filterProducts());
});

categorySelect.addEventListener("change", () => {
  renderProducts(filterProducts());
});

document.getElementById("btnRender").addEventListener("click", () => {
  renderProducts(filterProducts());
});


// ========================================
// INIT
// ========================================

renderCategories();
renderProducts(data.produtos);