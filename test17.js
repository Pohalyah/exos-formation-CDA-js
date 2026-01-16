const prompt = require("prompt-sync")();

//on créer une fonction "trouve" qui cherche et/ou trouve la voyelle
//dans la phrase du user et retourne true si oui, ou false
//si non, plus bas dans notre boucle, si la fonction "trouve"
//renvoie true, alors voyelle++, a la fin on renvoie le nombre
//de voyelle dans la phrase du user

phraseduUser = prompt("Dîtes une phrase: ")
function trouve(phraseduUser, i) {
    if (phraseduUser[i] == "a" || phraseduUser[i] == "e" || phraseduUser[i] == "i" || phraseduUser[i] == "o" || phraseduUser[i] == "u" || phraseduUser[i] == "y") {
        return true;
    } else {
        return false;
    }
}
let nbVoyelles = 0;
for (let i = 0; i < phraseduUser.length; i++) {
    if (trouve(phraseduUser, i) === true) {
        nbVoyelles++
    }
}


console.log(nbVoyelles);