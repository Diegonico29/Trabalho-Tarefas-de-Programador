function adicionar() {
    const input = document.getElementById("tarefa");
    const tabela = document.getElementById("tabela");

    if (input.value.trim() === "") {
        alert("Digite um valor válido!");
        return;
    }

    const tr = document.createElement("tr");

    const tdTarefa = document.createElement("td");
    tdTarefa.innerText = input.value;

    const tdAcao = document.createElement("td");

    // botao concluir
    const btnConcluir = document.createElement("button");
    btnConcluir.innerText = "Concluir";
    btnConcluir.className = "btn-concluir";

    let concluido = false; //controla se a tarefa foi feita ou nao

    btnConcluir.onclick = function () { 
        concluido = !concluido;

        if (concluido) {
            tdTarefa.style.textDecoration = "line-through";
            tdTarefa.style.color = "#8b949e";
            btnConcluir.innerText = "Concluído";
        } else {
            tdTarefa.style.textDecoration = "none";
            tdTarefa.style.color = "#c9d1d9";
            btnConcluir.innerText = "Concluir";
        }
    };

    // botao remover
    const btnRemover = document.createElement("button");
    btnRemover.innerText = "Remover";
    btnRemover.className = "btn-remover";

    btnRemover.onclick = function () {
        tr.remove();
    };

    tdAcao.appendChild(btnConcluir);
    tdAcao.appendChild(btnRemover);

    tr.appendChild(tdTarefa);
    tr.appendChild(tdAcao);

    tabela.appendChild(tr);

    input.value = "";
    input.focus();
}