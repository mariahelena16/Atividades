// Pega do HTML o elemento que possui id="btn"
// e armazena na variável constante chamada btn

const btn = document.getElementById("btn");



// Adiciona um "ouvinte" de evento ao botão
// Quando ocorrer um clique ("click"), a função gerarTexto será executada
btn.addEventListener("click", gerarTexto);

// Declaração da função que será chamada ao clicar no botão
function gerarTexto() {
    const valorStr = document.getElementById("nvezes").value;
    const valor = parseInt(valorStr, 10) || 0; // garante número
    if (valor <= 0) {
        alert("Informe um número maior que zero");
        return;
    }
    // Estrutura de repetição (loop)
    // let i = 0 → começa a contagem em 0
    // i <= 10 → repete enquanto i for menor ou igual a 10
    // i++ → aumenta 1 a cada repetição
    // seleciona o container onde os quadrados serão inseridos
    const container = document.getElementById("container");

    // se quiser apagar itens anteriores, descomente a linha abaixo
    // container.innerHTML = "";

    for (let i = 1; i <= valor; i++) {
        const novo = document.createElement("div");
        novo.classList.add("quadrado");
        novo.textContent = i;
        container.appendChild(novo);
    }

    document.getElementById("nvezes").value = "";
}

