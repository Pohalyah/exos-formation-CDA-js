const prompt = require("prompt-sync")();

//Créer un tableau multidimensionnel de 13*9 dans lequel des nombres
//aléatoires sont générés avec Math.random, et l'algo doit
//trouver le plus grand nombre de ce tableau

let bigTab1 = Array();

var x = 0;
var y = 1001;

lePlusGrandNbr = 0;

Math.random();

for (let i = 0; i < 13; i++) {

    bigTab1[i] = [];


    for (let j = 0; j < 9; j++) {

        bigTab1[i][j] = Math.round(Math.random() * (y - x));

        if (bigTab1[i][j] > lePlusGrandNbr) {
            lePlusGrandNbr = bigTab1[i][j]
        }


    }

}



console.log(bigTab1);
console.log("Le plus grand nombre du tableau est: " + lePlusGrandNbr)