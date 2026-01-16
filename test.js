const prompt = require("prompt-sync")();

let heure = Number(prompt("Saisir l'heure: "));

let minute = Number(prompt("Saisir les minutes: "));

let seconde = Number(prompt("Saisir les secondes: "));

seconde++;
if (seconde === 60) {
    seconde = 0
    minute = (minute + 1);
    if (minute === 60) {
        minute = 0
        heure = (heure + 1);
        if (heure === 24) {
            heure = 0;
        }
    }
}



console.log("Dans une seconde, il sera " + heure + " heure(s), " + minute + " minute(s) et " + seconde + " seconde(s)");