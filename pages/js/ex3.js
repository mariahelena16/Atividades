const numeros = [1, 4, 7, 10, 13, 16];

function contarPares() {
    const lista = document.getElementById("resultado");
    lista.innerHTML = ""; 

    for (let i = 0; i < numeros.length; i++) {
        const liValor = document.createElement("li");
        liValor.textContent = `Valor na posição ${i}: ${numeros[i]}`;
        lista.appendChild(liValor);
    }

    let contador = 0;
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            contador++;
        }
    }

    const li = document.createElement("li");
    li.textContent = `Quantidade de números pares: ${contador}`;
    lista.appendChild(li);
}