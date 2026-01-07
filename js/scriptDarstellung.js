const erstelltePersonen = document.getElementById("erstelltePersonen");

function showData () {
    for (let i = 0; i < personen.length; i++) {
        console.log(personen)
        let nameUndAlter = document.createElement("h5");
        nameUndAlter.innerText = `${personen[i].vorname} ${personen[i].nachname} ist ${personen[i].alter} Jahre alt.`;
        erstelltePersonen.appendChild(nameUndAlter);
    }
}


showData();
