let nombre = "Rodrigo";
let numero = 10;
let Numer0 = 20;
let circuito=true;

//const nombre2 ="MARIA";


console.log(Numer0);

let nombreuser = prompt("Introduzca su nombre por favor");
alert("Hola "+nombreuser);

let edaduser = prompt("Introduzca su edad por favor");
alert("Su edad es "+edaduser);

function cambiartexto(){
    let contenido = document.getElementById("parrafo");
    contenido.innerText = "HOLA ESTUDIANTES COMO ESTAN";

    let parrafos = document.getElementsByClassName("textos");

 /* parrafos[0].insertAdjacentText = "CAMBIO TOTAL";
    parrafos[1].insertAdjacentText = "CAMBIO TOTAL";
    parrafos[2].insertAdjacentText = "CAMBIO TOTAL"; */

    for(let i=0; i < parrafos.length; i++){
        //parrafos[i].innerText = "CAMBIO TOTAL del parrafo"
        parrafos[i].style.backgroundColor = "red";
        parrafos[i].style.color = "white";
    }

    
}

function cambiartexto2(){
    let contenido = document.getElementById("parrafo");
    contenido.innerText = "HOLA "+nombreuser, "Su edad es " +edaduser;
}

function cambiarcolor(){
    let contenido = document.getElementById("cajas");

}


