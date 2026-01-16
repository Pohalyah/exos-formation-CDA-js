//on créer 2 tableaux avec des valeurs prédefinies, et on calcule
//les valeurs du premier avec celles du deuxieme (chacun son tour)

let tableau1 = Array(4, 8, 7, 12);
let tableau2 = Array(3, 6);
let result = 0


for (let i = 0; i < tableau1.length; i++) {

    for (let j = 0; j < tableau2.length; j++) {

        result = result + tableau1[i] * tableau2[j];

    }

}

console.log(result);