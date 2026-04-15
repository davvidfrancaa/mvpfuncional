function adicionarTarefa() {
  let input = document.getElementById("tarefaInput");
  let texto = input.value.trim();

  if (texto === "") {
    alert("Digite uma tarefa!");
    return;
  }

  let li = document.createElement("li");

  let span = document.createElement("span");
  span.innerText = texto;

  span.onclick = function () {
    span.classList.toggle("concluida");
  };

  let btnRemover = document.createElement("button");
  btnRemover.innerText = "X";

  btnRemover.onclick = function () {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(btnRemover);

  document.getElementById("listaTarefas").appendChild(li);

  input.value = "";
}