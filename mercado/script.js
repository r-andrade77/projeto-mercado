const API_URL = "http://localhost:8080/produtos";

// --- READ (Listar) ---
async function carregarProdutos() {
    const grid = document.getElementById("grid-produtos");
    grid.innerHTML = ""; 

    try {
        const resposta = await fetch(API_URL);
        const produtos = await resposta.json();

        produtos.forEach(p => {
            const card = `
                <article class="card">
                    <span class="card-icon">🛒</span>
                    <h3>${p.nome}</h3>
                    <p>Qtd: ${p.quantidade}</p>
                    <p class="price">R$ ${p.preco.toFixed(2)}</p>
                    
                    <div class="card-actions">
                        <button class="btn-edit" onclick="prepararEdicao(${p.id}, '${p.nome}', ${p.quantidade}, ${p.preco})">
                            Editar
                        </button>
                        <button class="btn-delete" onclick="deletarProduto(${p.id})">
                            Excluir
                        </button>
                    </div>
                </article>
            `;
            grid.innerHTML += card;
        });
    } catch (erro) {
        console.error("Erro ao listar:", erro);
    }
}

// --- CREATE e UPDATE (Salvar) ---
document.getElementById("produto-form").addEventListener("submit", async (e) => {
    e.preventDefault();

    // 1. Pega os dados do formulário
    const id = document.getElementById("produto-id").value; // Input hidden
    const nome = document.getElementById("nome").value;
    const quantidade = document.getElementById("quantidade").value;
    const preco = document.getElementById("preco").value;

    const produto = { nome, quantidade, preco };

    // 2. Decide se é POST (Novo) ou PUT (Atualização)
    let metodo = "POST";
    let url = API_URL;

    if (id) {
        // Se tem ID, estamos editando!
        metodo = "PUT";
        url = `${API_URL}/${id}`;
    }

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(produto)
        });

        if (resposta.ok) {
            alert(id ? "Produto atualizado!" : "Produto cadastrado!");
            cancelarEdicao(); // Limpa o formulário e volta ao estado original
            carregarProdutos(); // Atualiza a lista
        } else {
            alert("Erro ao salvar. Verifique os dados.");
        }
    } catch (erro) {
        console.error("Erro:", erro);
    }
});

// --- Preparar Edição (Preenche o formulário) ---
function prepararEdicao(id, nome, qtd, preco) {
    // 1. Rola a página até o formulário para o usuário ver
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // 2. Preenche os inputs com os dados do produto clicado
    document.getElementById("produto-id").value = id;
    document.getElementById("nome").value = nome;
    document.getElementById("quantidade").value = qtd;
    document.getElementById("preco").value = preco;

    // 3. Muda a aparência do formulário para "Modo Edição"
    document.getElementById("titulo-form").innerText = "Editar Produto";
    document.getElementById("btn-salvar").innerText = "Atualizar";
    document.getElementById("btn-salvar").style.backgroundColor = "#1976d2"; // Azul
    document.getElementById("btn-cancelar").style.display = "block"; // Mostra botão cancelar
}

// --- Cancelar Edição (Reseta o formulário) ---
function cancelarEdicao() {
    // 1. Limpa os inputs
    document.getElementById("produto-form").reset();
    document.getElementById("produto-id").value = ""; // Limpa o ID escondido

    // 2. Volta a aparência para "Modo Criação"
    document.getElementById("titulo-form").innerText = "Novo Produto";
    document.getElementById("btn-salvar").innerText = "Adicionar ao Estoque";
    document.getElementById("btn-salvar").style.backgroundColor = ""; // Volta a cor original (verde CSS)
    document.getElementById("btn-cancelar").style.display = "none"; // Esconde botão cancelar
}

// --- DELETE (Excluir) ---
async function deletarProduto(id) {
    if (confirm("Tem certeza que deseja excluir este item?")) {
        try {
            const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
            if(res.ok) carregarProdutos();
            else alert("Erro ao deletar");
        } catch (erro) {
            console.error("Erro:", erro);
        }
    }
}

// Inicializa
carregarProdutos();