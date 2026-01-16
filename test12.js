const prompt = require("prompt-sync")();

//le user rentre l'ordonnée et l'abscisse de son tableau
//le tableau est un multidimensionnel, et il retourne
//donc le tableau avec la taille entrée par l'user, rempli de 0

let bigTab = Array();

nbrColonne = Number(prompt("Entrez l'ordonnée (hauteur) du tableau: "))
nbrLigne = Number(prompt("Entrez l'abscisse (largeur) du tableau: "))

for (let i = 0; i < nbrColonne; i++) {

    bigTab[i] = [];
    // Initialisation de [i]=[], comme ca i devient des tableaux (pour créer les autres lignes)

    for (let j = 0; j < nbrLigne; j++) {

        bigTab[i][j] = 0;
        //Initialisation de j = 0

    }

}

console.log(bigTab);

