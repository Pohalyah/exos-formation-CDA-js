const prompt = require("prompt-sync")();

//Calculer le nombre de mot dans une phrase
//on demande un mot au user, avec x.length on peut savoir le nombre
//de lettre (nombre de caractere) dans son mot
//on demande ensuite une phrase, et ensuite avec la fonction suivante
//on regarde avec /\s/ si le caractere est un espace etc, et en fonction 
//de ca, on sait si on est dans un mot ou non

motduUser = prompt("Dîtes un mot: ")

console.log(motduUser.length)

phraseduUser = prompt("Dîtes une phrase: ")

// const count = (phraseduUser) => {

let nbMot = 1;

for (let index = 0; index < phraseduUser.length; index++) {
    if (phraseduUser[index] == ' ') {
        nbMot++
    }

}


// for (const char of phraseduUser) {
//     if (/\s/.test(char)) {
//         inWord = false;
//     } else if (!inWord) {
//         inWord = true;
//         c++;
//     }

// }
//     return c;
// }

console.log(nbMot);