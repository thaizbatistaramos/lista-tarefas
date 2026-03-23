let lista = document.getElementById("lista");

// carregar tarefas ao abrir
window.onload = function () {
    let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
    tarefas.forEach(tarefa => criarTarefa(tarefa.texto, tarefa.concluida));
};

function salvarTarefas() {
    let itens = document.querySelectorAll("li");
    let tarefas = [];

    itens.forEach(li => {
    tarefas.push({
    texto: li.firstChild.textContent,
    concluida: li.classList.contains("concluida")
    });
    });

    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function adicionarTarefa() {
    let input = document.getElementById("tarefaInput");
    let texto = input.value;

    if (texto === "") {
    alert("Digite uma tarefa!");
    return;
    }

    criarTarefa(texto, false);
    input.value = "";
    salvarTarefas();
}

function criarTarefa(texto, concluida) {
    let li = document.createElement("li");
    li.textContent = texto;

    if (concluida) {
    li.classList.add("concluida");
    }

    li.onclick = function () {
    li.classList.toggle("concluida");
    salvarTarefas();
    };

  // botão editar
    let editar = document.createElement("button");
    editar.textContent = "✏️";
    editar.onclick = function (e) {
    e.stopPropagation();
    let novoTexto = prompt("Editar tarefa:", li.firstChild.textContent);
    if (novoTexto) {
    li.firstChild.textContent = novoTexto;
    salvarTarefas();
    }
    };

  // botão remover
    let remover = document.createElement("button");
    remover.textContent = "❌";
    remover.onclick = function (e) {
    e.stopPropagation();
    li.remove();
    salvarTarefas();
    };

    li.appendChild(editar);
    li.appendChild(remover);
    lista.appendChild(li);

    function limparTudo() {
    lista.innerHTML = "";
    localStorage.removeItem("tarefas");
}
}