
let contador = 0;

const contadorSpan = document.getElementById("contador");
const btnIncrementar = document.getElementById("incrementar");
const btnDecrementar = document.getElementById("decrementar");

btnIncrementar.addEventListener("click", () => {
    contador++;
    contadorSpan.textContent = contador;
});

btnDecrementar.addEventListener("click", () => {
    if (contador > 0) {
        contador--;
        contadorSpan.textContent = contador;
    } else {
        alert("O contador já está em zero!");
    }
});



const inputTexto = document.getElementById("inputTexto");
const paragrafosDiv = document.getElementById("paragrafos");
const charCount = document.getElementById("charCount");


inputTexto.addEventListener("input", () => {
    let texto = inputTexto.value.replace(/\s/g, "");
    charCount.textContent = texto.length;
});


inputTexto.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && inputTexto.value.trim() !== "") {
        let p = document.createElement("p");
        p.textContent = inputTexto.value;
        paragrafosDiv.appendChild(p);
        inputTexto.value = "";
        charCount.textContent = 0;
    }
});



const tipoLista = document.getElementById("tipoLista");
const btnAddLista = document.getElementById("addLista");
const listasDiv = document.getElementById("listas");

btnAddLista.addEventListener("click", () => {
    let tipo = tipoLista.value;
    let lista = document.createElement(tipo);

    for (let i = 1; i <= 3; i++) {
        let item = document.createElement("li");
        item.textContent = "Item " + i;
        lista.appendChild(item);
    }

    listasDiv.appendChild(lista);
});



const btnReset = document.getElementById("reset");

btnReset.addEventListener("click", () => {
    contador = 0;
    contadorSpan.textContent = 0;

    paragrafosDiv.innerHTML = "";
    listasDiv.innerHTML = "";

    inputTexto.value = "";
    charCount.textContent = 0;
});