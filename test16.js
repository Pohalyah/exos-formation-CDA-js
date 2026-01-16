const prompt = require("prompt-sync")();

//ici on demande une phrase a l'user, et on souhaite lui retourner
//les caracteres similaires a ceux de const voyelles
//(pour trouver les voyelles), si le caractere est similaire
//a un des caracteres de voyelles, alors count++, a la fin
//count++ donnera le nombre de voyelle dans la phrase du user

phraseduUser = prompt("Dîtes une phrase: ")

let nbVoyelles = 0;
for (let i = 0; i < phraseduUser.length; i++) {
    if (phraseduUser[i] == "a" || phraseduUser[i] == "e" || phraseduUser[i] == "i" || phraseduUser[i] == "o" || phraseduUser[i] == "u" || phraseduUser[i] == "y") {
        nbVoyelles++
    }
}
// const cVoyelles = (phraseduUser) => {

//     const voyelles = "aeiouyAEIOUY";
//     let count = 0;

//     for (const char of phraseduUser) {
//         if (voyelles.includes(char)) {
//             count++;
//         }

//     }
//     return count;
// }
console.log(nbVoyelles);