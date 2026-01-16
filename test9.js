const prompt = require("prompt-sync")();

//le user entre des numéros jusqu'a ce qu'il entre un 0, et ensuite 
//cela renvoie le plus grand numero que le user a envoyé parmis tous

let numeros = Number(prompt("Entrez un numéro: "));
let plusGrandNombre = numeros;


while (numeros != 0) {
    numeros = prompt("Entrez un numéro: ")

    if (numeros > plusGrandNombre) {
        plusGrandNombre = numeros
    }

}

console.log(plusGrandNombre);

