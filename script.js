const URL_API = "http://localhost:8080/produtos";

// --- Funções Utilitárias ---

// Formata um número para o padrão de moeda brasileiro (R$ 1.234,56)
const formatarMoeda = (valor) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
};

// --- Lógica Principal ---

// 1. Busca os dados no Java (GET)
async function carregarVitrine() {
    try {
        const resposta = await fetch(URL_API);
        if (!resposta.ok) throw new Error('Falha ao buscar dados');
        const produtos = await resposta.json();
        renderizarCards(produtos);
    } catch (erro) {
        console.error("Erro:", erro);
        alert("Não foi possível carregar os produtos do mercado.");
    }
}

// 2. Renderiza os dados no formato de CARDS HTML
function renderizarCards(produtos) {
    const gridView = document.getElementById("grid-produtos");
    gridView.innerHTML = ""; // Limpa a vitrine

    if (produtos.length === 0) {
        gridView.innerHTML = "<p>Nenhum produto disponível no momento.</p>";
        return;
    }

    produtos.forEach(p => {
        // Como não temos imagem no banco, geramos um placeholder com a inicial do produto
        const inicial = p.nome.charAt(0).toUpperCase();
        const imagemPlaceholder = `https://placehold.co/280x180/e0e0e0/757575?text=${inicial}`;

        const cardHTML = `
            <article class="product-card">
                <div class="card-image">
                    <img src="${imagemPlaceholder}" alt="Foto de ${p.nome}">
                </div>
                <div class="card-content">
                    <h3>${p.nome}</h3>
                    <p class="price">${formatarMoeda(p.preco)}</p>
                    <p class="stock">Disponível: ${p.quantidade} un.</p>
                    
                    <button class="btn-buy" onclick="alert('Funcionalidade de compra em breve!')">
                        Comprar
                    </button>
                     <button class="btn-delete-card" onclick="deletarProduto(${p.id})">
                        Remover do Estoque
                    </button>
                </div>
            </article>
        `;
        gridView.innerHTML += cardHTML;
    });
}

// 3. Cadastro de Produto (POST) - Mantido para funcionalidade
document.getElementById("produto-form").addEventListener("submit", async (event) => {
    event.preventDefault();

    const novoProduto = {
        nome: document.getElementById("nome").value,
        quantidade: parseInt(document.getElementById("quantidade").value),
        preco: parseFloat(document.getElementById("preco").value)
    };

    try {
        const resposta = await fetch(URL_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novoProduto)
        });

        if (resposta.ok) {
            alert("Produto cadastrado com sucesso!");
            document.getElementById("produto-form").reset();
            carregarVitrine(); // Atualiza a vitrine automaticamente
        } else {
            // Tenta ler a mensagem de erro do backend, se houver
            const erroBody = await resposta.text(); 
            alert(`Erro ao salvar: ${erroBody || 'Verifique os dados.'}`);
        }
    } catch (erro) {
        console.error("Erro na requisição:", erro);
        alert("Erro de conexão com o servidor.");
    }
});

// 4. Deletar (DELETE)
async function deletarProduto(id) {
    if (confirm("Tem certeza que deseja remover este item do estoque?")) {
        try {
            const resposta = await fetch(`${URL_API}/${id}`, { method: "DELETE" });
            if (resposta.ok) {
                 carregarVitrine();
            } else {
                alert("Não foi possível deletar o produto.");
            }
        } catch (error) {
             console.error("Erro ao deletar:", error);
        }
    }
}

// Inicializa a aplicação
carregarVitrine();