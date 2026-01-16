const prompt = require("prompt-sync")();

//on demande un numero au user, et avec un boucle for on 
//multiplie les numéro de 1 jusqu'a x (valeur de l'user)
//et on renvoie donc son resultat

let nombreDepart = Number(prompt("Entrez un nombre de départ: "));
let result = 1;

for (let index = 1; index <= nombreDepart; index++) {

    result = index * result;
}

console.log(result)