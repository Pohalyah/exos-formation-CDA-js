const prompt = require("prompt-sync")();

let nombredeP = Number(prompt("Saisissez le nombre de photocopie: "));
let prixTotal;
const PRIXDE10 = 0.1;
const PRIXDE10A20 = 0.09;
const PRIXDE20PLUS = 0.08;

if (nombredeP <= 10) {
    console.log("Vous devez payer " + nombredeP * PRIXDE10 + " E")
} else {

    if (nombredeP <= 20) {
        prixTotal = PRIXDE10 * 10 + (nombredeP - 10) * 0.09;
        console.log("Vous devez payer " + prixTotal + " E")
    } else {

        if (nombredeP > 20) {
            prixTotal = PRIXDE10 * 10 + PRIXDE10A20 * 10 + PRIXDE20PLUS * (nombredeP - 20)
            console.log("Vous devez payer " + prixTotal + " E")
        }
    }
}