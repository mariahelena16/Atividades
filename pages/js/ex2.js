function adicionarSaudacao() {
      const input = document.getElementById("nomeInput");
      const nome = input.value.trim();
      const lista = document.getElementById("listaSaudacoes");

      if (nome !== "") {
        const li = document.createElement("li");
        li.textContent = `Olá, ${nome}! Seja bem-vinda(o)!`;
        lista.appendChild(li);
        input.value = ""; 
      }
    }