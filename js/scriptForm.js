const vorname = document.getElementById("vorname"); // Konstanten
const nachname = document.getElementById("nachname");
const alter = document.getElementById("alter");
const submit = document.getElementById("submit");

console.log(vorname);
vorname.addEventListener("keyup", checkName); // wichtig nicht () weil dann wird es direkt ausgeführt
nachname.addEventListener("keyup", checkName);
alter.addEventListener("keyup", checkAlter);
submit.addEventListener("click", saveAsPerson)

loadLastThing();

let personen = [];

function checkName(event) {
    const element = event.target;
    const errorElement = document.getElementById(element.id + "Error");

    // muss größer als 3 Zeichen sein
    if (element.value.length > 3) {
        errorElement.style.display = "none";
        return;
    }

    // console.log(element.id + "Error")

    errorElement.style.display = "block";

    saveCurrentThing();
}

function checkAlter () {
    // muss zwischen 0 und 200 sein
    const alter = document.getElementById("alter").value;
    const alterError = document.getElementById("alterError");

    if (alter >= 0 && alter < 200) {
        alterError.style.display = "none";
        return;
    }

    alterError.style.display = "block";

    saveCurrentThing();
}

function saveCurrentThing () {
    // let person = new Person(vorname.value, nachname.value, alter.value);
    // localStorage.setItem("person", person.toString());

    localStorage.setItem("vorname", vorname.value);
    localStorage.setItem("nachname", nachname.value);
    localStorage.setItem("alter", alter.value);
}

function loadLastThing () {
    vorname.value = localStorage.getItem("vorname");
    nachname.value = localStorage.getItem("nachname");
    alter.value = localStorage.getItem("alter");
}

function saveAsPerson () {
    let person = new Person(vorname.value, nachname.value, alter.value);
    console.log(person);

    personen.push(person);
    console.log(personen);

    showData();
}

class Person {
    vorname;
    nachname;
    alter;


    constructor(vorname, nachname, alter) {
        this.vorname = vorname;
        this.nachname = nachname;
        this.alter = alter;
    }
}