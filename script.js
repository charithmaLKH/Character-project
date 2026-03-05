let characters = ["Garfield", "Odie", "Nermal", "Pooky", "Jon"];

let selectBox = document.getElementById("characterSelect");

for (let i = 0; i < characters.length; i++) {
    let option = document.createElement("option");
    option.text = characters[i];
    option.value = characters[i];
    selectBox.appendChild(option);
}

function changeImage() {
    let selectedCharacter = selectBox.value;
    document.getElementById("characterImage").src =
        "images/" + selectedCharacter.toLowerCase() + ".jpg";
}