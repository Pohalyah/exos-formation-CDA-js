const prompt = require("prompt-sync")();

//le user entre combien de long fera son array, et ensuite il entre
//les valeurs "x" fois, a la fin, cela renvoie les valeurs supérieures
//ou égales a 10

let tableau01 = Array();
let nombreEleve = 0;
let noteSup10 = Array();

nombreEleve = Number(prompt("Combien d'élèves ?"));

for (let i = 0; i < nombreEleve; i++) {

    tableau01.push(prompt("Entrez les notes de la classe: "))

}

let j = 0;
for (let i = 0; i < nombreEleve; i++) {
    if (tableau01[i] >= 10) {
        noteSup10[j] = tableau01[i]
        j++
    }

}


console.log("Voici les notes supérieures ou égales à 10: " + noteSup10)
