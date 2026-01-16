const prompt = require("prompt-sync")();

//on demande au user son age, son nombre d'annee de permis,
//son ombre de sinistre et sa fidelite, en fonction de
//ces valeurs, on renvoie un resultat

let age = Number(prompt("Saisissez votre âge: "));

let anneedePermis = Number(prompt("Saisissez depuis combien de temps, en année arrondie, vous possédez votre permis: "));

let sinistre = Number(prompt("Saissisez votre nombre de d'accident(s)/sinistre(s): "));

let fidelite = Number(prompt("Entrez si vous êtes dans la maison depuis plus d'1 an (O/N): "))

let points = 0;

if (age >= 25) {
    points = points + 1;
}

if (anneedePermis >= 2) {
    points = points + 1;
}

if (fidelite === "O") {
    points = 3
}

points = points - sinistre

console.log(points);

if (points < 0) {
    console.log("Nous ne pouvons pas vous assurer.")
}

switch (points) {
    case 0:
        console.log("Nous pouvons vous assurer avec le tarif rouge.")
        break;
    case 1:
        console.log("Nous pouvons vous assurer avec le tarif orange.")
        break;
    case 2:
        console.log("Nous pouvons vous assurer avec le tarif vert.")
        break;
    case 3:
        console.log("Bienvenue à la maison, nous pouvons vous assurer avec le tarif bleu.")
        break;
    default:
        break;
}