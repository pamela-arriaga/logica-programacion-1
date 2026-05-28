//Number cambia el texto a numero porque prompt solo ingresa texto
let numero1 = Number(prompt("Ingresa el número uno")); 
let numero2 = Number(prompt("Ingresa el número dos"));
let numero3 = Number(prompt("Ingresa el número tres"));

//comparamos el valor de numero 1 y 2 && 2 y 3
if(numero1 === numero2 && numero2 === numero3){
    console.log("Los números son iguales!!");
}else{
    //creamos un arreglo con las variables de los números
    let numeros = [numero1, numero2, numero3];
    //spread (...) = hace una copia del arreglo original para utilizarla
    //.sort((a, b) => a - b) donde recibe 2 parametros y los compara entre si. 
    // .sort() ordena el arreglo
    //a y b compara los valores que ingresa el usuario
    let numMayor = [...numeros].sort((a, b) => b - a);  //descendente
    let numMenor = [...numeros].sort((a, b) =>  a - b); //ascendente
    //accede al valor del arreglo .join()
    console.log("Los numeros van de mayor a menor", numMayor.join(", "));
    console.log("Los numeros van de menor a mayor", numMenor.join(", "));

    //COMO YA ESTA ORDENADO POR EL .sort, solo accedemos a la posicion dentro del arreglo
    console.log("El número mayor es: ", numMayor[0]);
    console.log("El número menorr es: ", numMayor[1]);
    console.log("El número del medio es: ", numMayor[3]);
}