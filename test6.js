const prompt = require("prompt-sync")();

//on demande un numero au user, et avec un boucle for on 
//aditionne les numéro de 1 jusqu'a x (valeur de l'user)
//et on renvoie donc son resultat

let result = 0;

let nombreDepart = Number(prompt("Entrez un nombre de départ: "))
for (let index = 1; index <= nombreDepart; index++) {

    result = index + result;

}

console.log(result)