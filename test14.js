const prompt = require("prompt-sync")();

//Jeu du pion dans une boite

let iI = Number(prompt("Saisissez la ligne de depart 0-5"))
let jJ = Number(prompt("Saisissez la colonne de depart 0-5"))
let plateauPartie = Array();
let exit = false;

for (let i = 0; i < 6; i++) {

    plateauPartie[i] = [];
    for (let j = 0; j < 6; j++) {

        plateauPartie[i][j] = "O";
    }
}

plateauPartie[iI][jJ] = "X";


console.log(plateauPartie)

while (iI >= 0 && jJ >= 0 && iI <= 5 && jJ <= 5 && exit === false) {
    ijDeplacement = (prompt("Z Q S D"))
    plateauPartie[iI][jJ] = "O";
    switch (ijDeplacement) {
        case "Z", "z":
            if (iI > 0) {
                iI = iI - 1;
            } else {
                console.log("Mouvement impossible")
                exit = true;
            }

            break;
        case "Q", "q":
            if (jJ > 0) {
                jJ = jJ - 1
            } else {
                console.log("Mouvement impossible")
                exit = true;
            }

            break;
        case "S", "s":
            if (iI < 5) {
                iI = iI + 1
            } else {
                console.log("Mouvement impossible")
                exit = true;
            }

            break;
        case "D", "d":
            if (jJ < 5) {
                jJ = jJ + 1
            } else {
                console.log("Mouvement impossible")
                exit = true;
            }

            break;
        default:
            console.log("Déplacement inconnu")
            break;
    }
    plateauPartie[iI][jJ] = "X";
    console.log(plateauPartie)

}
