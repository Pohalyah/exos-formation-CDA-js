const prompt = require("prompt-sync")();

let reponse;

let sexe = prompt("Saisissez votre sexe (H/F): ");

let age = Number(prompt("Saisissez votre âge: "))

if (sexe === "H" && age >= 20) {
    reponse = "Vous êtes imposable";
} else {
    if (sexe === "F" && age >= 18 && age <= 35) {
        reponse = "Vous êtes imposable";
    } else {
        reponse = "Vous n'êtes pas imposable";
    }
}

console.log(reponse);