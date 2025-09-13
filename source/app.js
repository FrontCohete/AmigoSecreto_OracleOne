// Arreglo para guardar los amigos
let friendsList = [];
let selectedList = [];


function _AddFriend() {
    const input = document.getElementById("amigoTxt");
    const nombre = input.value.trim();

    if (nombre !== "") {
        // Añadir al arreglo
        friendsList.push(nombre);
        // Mostrar en la lista
        actualizarLista();
        // Limpiar input
        input.value = "";
    }
}

function actualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // limpiar antes de volver a pintar

    friendsList.forEach(amigo => {
        const li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}


function _SelectFriend() {
    
    if (friendsList.length === 0) {
        alert("Se han seleccionado todos los amigos de la lista");
        return;
    }
    // elegir índice aleatorio
    let indice = Math.floor(Math.random() * friendsList.length);;

    // sacar el amigo del arreglo (splice lo elimina y devuelve en un array)
    let amigoSeleccionado = friendsList.splice(indice, 1)[0];

    alert("Amigo seleccionado: " + amigoSeleccionado);
}

document.querySelector("form").addEventListener("submit", function(event) {
    event.preventDefault(); // No recarga la pagina
    document.getElementById("btnAgregar").click();
});

