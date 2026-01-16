const prompt = require("prompt-sync")();

let nombreDepart = Number(prompt("Entrez un nombre de départ: "));

for (let index = 1; index <= 10; index++) {
    console.log(nombreDepart + index);
}