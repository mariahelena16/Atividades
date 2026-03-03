const btn = document.getElementById("btn");
    const input = document.getElementById("nvezes");
    const container = document.getElementById("container");

    btn.addEventListener("click", function() {
        container.innerHTML = ""; // limpa os quadrados anteriores
        
        const numero = parseInt(input.value);

        for (let i = 0; i < numero; i++) {
            const quadrado = document.createElement("div");
            
            quadrado.style.width = "50px";
            quadrado.style.height = "50px";
            quadrado.style.backgroundColor = "blue";
            quadrado.style.margin = "5px";
            quadrado.style.display = "inline-block";

            container.appendChild(quadrado);
        }
    });