//Validar numeros tecleados por usuario
function esNumero(){

    let isNum;
    do{
        num=prompt("Por favor introduce un numero");

        if(isNaN(num)==false){
            isNum=true;
            return num;
        }
    }while(!isNum)
}
//Validar numeros pasados por argumentos
function esNumero(num){

    let isNum;
    do{
        if(isNaN(num)==false){
            isNum=true;
            return num;
        }

        num=prompt("Por favor introduce un numero");

    }while(!isNum)
}

//console.log(esNumero());

//console.log(esNumero("r"));



/*Ejercicio 1: Saludo personalizado

Crea una función llamada saludar que acepte un nombre como argumento y devuelva un mensaje de saludo como: "¡Hola, [nombre]!".*/

function saludar(nombre){
    return "¡Hola, "+nombre+" !";
}

//console.log(saludar("Hector"));

/**Ejercicio 2: Suma de dos números

Crea una función llamada suma que acepte dos números y devuelva la suma de estos. */
const suma=(a,b)=>esNumero(a)+esNumero(b);

//console.log(suma(10,12));

/**Ejercicio 3: Números pares Escribe una función llamada esPar que reciba un número y devuelva true si el número es par o false si es impar. */
function esPar(num){
    let mensaje;
    if(num!=0){
        if(num%2==0){
            mensaje=" es par"
        }else{
            mensaje=" es impar" 
        }
    }

    return num+mensaje;
}
//console.log(esPar(esNumero()));
//console.log(esPar(esNumero("a")));
//console.log(esPar(esNumero(12)));

/** Ejercicio 4: Mayor de tres números Escribe una función llamada mayorDeTres que reciba tres números como argumentos y devuelva el número mayor.*/

function mayorDeTres(n1,n2,n3){

    let numeros=[n1,n2,n3];
    let mayor=0;

    for (let i = 0; i < numeros.length; i++) {
        if(numeros[i]>mayor){
            mayor=numeros[i]
        }
    }

    return mayor;
}

/*console.log(mayorDeTres(esNumero(12),esNumero(20),esNumero(222)));
console.log(mayorDeTres(esNumero(34333),esNumero(20222),esNumero(333)));*/

/**Ejercicio 5: Conversión de grados Celsius a Fahrenheit

Crea una función llamada celsiusAFahrenheit que convierta una temperatura de grados Celsius a Fahrenheit usando la fórmula: F = (C * 9/5) + 32. */

function celsiusAFahrenheit(temp){
    return "La temperatura "+temp+" celsius en fahrenheit es: "+((temp*9/5)+32);
}

console.log(celsiusAFahrenheit(35));

