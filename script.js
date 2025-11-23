let cardConteiner = document.querySelector(".card-container");
let caixaBusca = document.querySelector("#caixa-busca");
let btnOrdenar = document.querySelector("#sort-button");
let dados = [];

async function iniciarBusca() {
    try {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados);

        btnOrdenar.addEventListener("click", () => {
            const termoBusca = caixaBusca.value.toLowerCase();
            const dadosFiltrados = dados.filter(dado => 
                dado.nome.toLowerCase().includes(termoBusca) || 
                dado.descricao.toLowerCase().includes(termoBusca)
            );

            // Ordena os dados filtrados por ano (ascendente)
            dadosFiltrados.sort((a, b) => a.ano - b.ano);
            renderizarCards(dadosFiltrados);
        });

        caixaBusca.addEventListener("input", (evento) => {
            const termoBusca = evento.target.value.toLowerCase();
            const resultados = dados.filter(dado => 
                dado.nome.toLowerCase().includes(termoBusca) || 
                dado.descricao.toLowerCase().includes(termoBusca)
            );
            renderizarCards(resultados);
        });
    } catch (error) {
        console.error("Falha ao buscar ou processar os dados:", error);
    }
}

function renderizarCards(dados) {
    cardConteiner.innerHTML = ""; // Limpa o container antes de renderizar
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.ano}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}"target="_blank">Saiba 
        mais</a>
        `
        cardConteiner.appendChild(article);
    }
}

iniciarBusca();
