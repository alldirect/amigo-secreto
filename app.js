const amigosList = [];
let lista = "";

function adicionarAmigo() {
	const nomeAmigo = document.getElementById("amigo").value.trim().toUpperCase();

	if (nomeAmigo === "") {
		alert("Por favor, insira um nome.");
		return;
	}
	// Verifica se o nome já está presente no array
	if (amigosList.includes(nomeAmigo)) {
		alert("Este nome já foi inserido.");
		document.getElementById("amigo").value = "";
		document.getElementById("amigo").focus();
		return;
	}
	amigosList.push(nomeAmigo);
	document.getElementById("amigo").value = "";
	document.getElementById("amigo").focus();
	//document.getElementById('listaAmigos').innerText = amigosList;
	// Seleciona o elemento UL
	lista = document.getElementById("listaAmigos");

	// Percorre o array e cria um <li> pra cada item
	lista.innerHTML = "";
	amigosList.forEach(function (amigo) {
		const item = document.createElement("li");
		item.textContent = amigo;
		lista.appendChild(item);
	}
	);
}

function sortearAmigo() {
	if (amigosList.length === 0) {
		alert("Adicione pelo menos um amigo para sortear.");
		return;
	}
	const sorteado = amigosList[Math.floor(Math.random() * amigosList.length)];
	document.getElementById("resultado").innerText = "O amigo secreto sorteado é: " + sorteado;
	lista.innerHTML = "";
}