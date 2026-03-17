function adicionar() {
    let input = document.getElementById("Tarefa");
    let lista = document.getElementById("Lista");

    let item = document.createElement("li");
    item.textContent = input.value;

    lista.appendChild(item);

    input.value ="";
}