const prompt = require("prompt-sync")();

//on initialise un tableau avec des valeurs predefinies,
//et on regarde lequel de ces chiffres est le plus grand
//en les comparant 1 par 1

let numeros = Array(-1, 2, 5, 90, 14, -5, 7, 0, 65, 80);
let plusGrandNombre = numeros[0];

for (let index = 1; index < numeros.length; index++) {
    // numeros = prompt("Entrez le numéro " + index + ": ")

    if (numeros[index] > plusGrandNombre) {
        plusGrandNombre = numeros[index]
    }

}

console.log("Le plus grand de ces nombres est: " + plusGrandNombre);
