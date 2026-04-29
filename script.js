// Ejercicio 
// Declara una función que acepte una palabra como parámetro y la devuelva con todos sus caracteres en mayúsculas y separados por espacios.
//  Ejemplo: Para "Ana" devolverá "A N A".

function convertirPalabras(palabra){
    return palabra.toUpperCase().split("").join(" ");
}
console.log(convertirPalabras("ares"));



// Ejercicio 2
// Declara una función que acepte un nombre como parámetro y devuelva el número de palabras que tiene el nombre. 
// Ejemplo: Para "Antonio Alberto Jesús" devolverá 3.


function contarPalabras(palabras){
    return palabras.split(" ").length
}
console.log(contarPalabras("la vida es una tomboola de luz y de color"));

// Ejercicio 3:
// Diseña un algoritmo que cuente las veces que aparece una determinada letra en una frase.

function contarLetra(frase, letra){
    let contador = 0;    
    for(let i = 0; i < frase.length; i++){
        if(frase[i] === letra){
            contador++;
        }
    }
    return contador;
}
console.log(contarLetra("la vida es dura pero mas dura es la verdura. no existe nada mejor que quedarse en la cama cuando llueve", "e"));