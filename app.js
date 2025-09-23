//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

let friends = [];

function addFriend() {
  let name = document.getElementById("amigo").value;
  if (name == "") {
    alert("Por favor, insira um nome.");
  } else {
    friends.push(name);
    document.getElementById("amigo").value = "";
    updateList();
  }
}

function updateList() {
  let friendList = document.getElementById("listaAmigos");
  friendList.innerHTML = "";
  for (let i = 0; i < friends.length; i++) {
    let newListItem = document.createElement("li");
    newListItem.innerHTML = friends[i];
    friendList.appendChild(newListItem);
  }
}

function randomPick() {
  if (friends.length < 2) {
    alert("Adicione mais amigos ao sorteio");
  } else {
    let winnerIndex = Math.floor(Math.random() * friends.length);
    let winnerResult = document.getElementById("resultado");
    winnerResult.innerHTML = `O amigo sorteado é: ${friends[winnerIndex]}`;
    winnerResult.appendChild(newWinner);
  }
}
