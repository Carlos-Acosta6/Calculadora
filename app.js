const listaTeclas = document.querySelectorAll(".blancos");
let input = document.querySelector("#presentar-numeros");
const realizarOperacion = document.querySelector(".operar");

const resetear = document.querySelector("#reset");
const eliminarUltimo = document.querySelector("#del");

function obtenerTecla() {
  listaTeclas.forEach((tecla) => {
    tecla.addEventListener("click", function () {
      const valor = tecla.dataset.value;
      input.value += valor;
    });
  });
}

// LLAMAMOS LA FUNCION

obtenerTecla();

// AGREGAMOS UN EVENTO AL BOTON ( = )

realizarOperacion.addEventListener("click", function () {
  // VALIDAMOS

  if (input.value === "" || input.value === undefined) {
    input.value = "Invalido";
  } else {
    const calculo = eval(input.value);
    input.value = calculo;
  }
});

resetear.addEventListener("click", function () {
  input.value = "";
});

eliminarUltimo.addEventListener("click", function () {
  let borrar = input.value;
  let resultado = borrar.slice(0, -1);
  input.value = resultado;
});

// TEMAS

let Boton1 = document.querySelector("#Btn-1");
let Boton2 = document.querySelector("#Btn-2");
let Boton3 = document.querySelector("#Btn-3");

// ELEMENTOS A CAMBIAR

const cuerpo = document.querySelector("body");
const numeros = document.querySelector(".numeros");
const contenedorBotones = document.querySelector(".container-boton");
const pantalla = document.querySelector("#presentar-numeros")
const colorNumeros = document.querySelector('#presentar-numeros')
const colorTitulo = document.querySelector('.titulo')
const root = document.documentElement

const abajo = document.querySelector('.abajo')
const operar = document.querySelector('.operar')
const botonesBlancos = document.querySelectorAll('.blancos')


function switchBotones (){

  Boton1.style.backgroundColor = "transparent";
  Boton2.style.backgroundColor = "transparent";
  Boton3.style.backgroundColor = "transparent";

}

 

   

Boton1.addEventListener("click", function () {

  switchBotones()
  Boton1.style.backgroundColor = "#d03f2f";

  // BACKGROUNDS

  cuerpo.style.backgroundColor = '#3a4764';
  contenedorBotones.style.backgroundColor = '#232c43';
  pantalla.style.backgroundColor = '#182034';

  // COLOR DE LETRA
  
  numeros.style.color = '#ffffff';

  contenedorBotones.style.color = '#';
  contenedorBotones.style.setProperty ('--before-color', '#ffffff')
  colorNumeros.style.color = '#ffffff';
  colorTitulo.style.color = '#ffffff';
  operar.style.color =  '#ffffff'


  // COLOR Y SOMBRAS DE LOS BOTONES DE ELIMINAR

  root.style.setProperty('--key-background-azul', '#637097');
  root.style.setProperty('--key-shadow-azul', '#404e72');
  
  // PANEL DE BOTONES

  abajo.style.backgroundColor = '#232c43';

  botonesBlancos.forEach((tecla) =>{

    tecla.style.backgroundColor = '#e6e6e6'
    tecla.style.setProperty('--key-shadow-orange', '#a69d91')
    tecla.style.color = '#444b5a'

  });

  operar.style.backgroundColor = '#d03f2f';
  operar.style.setProperty('--key-shadow-red', '#93261a')
  


});

Boton2.addEventListener("click", function () {

  switchBotones()
  Boton2.style.backgroundColor = "#d03f2f";

  // BACKGROUNDS

  cuerpo.style.backgroundColor = '#e6e6e6';
  contenedorBotones.style.backgroundColor = '#d1cccc';
  pantalla.style.backgroundColor = '#ededed';

  // COLOR DE LETRA
  
  numeros.style.color = '#35352c';
  contenedorBotones.style.color = '#35352c';
  contenedorBotones.style.setProperty ('--before-color', '#35352c')
  colorNumeros.style.color = '#35352c';
  colorTitulo.style.color = '#35352c';
  operar.style.color =  '#ffffff'


  // COLOR Y SOMBRAS DE LOS BOTONES DE ELIMINAR

  root.style.setProperty('--key-background-azul', '#377f86');
  root.style.setProperty('--key-shadow-azul', '#1b5f65');
  
  // PANEL DE BOTONES

  abajo.style.backgroundColor = '#d1cccc';

  botonesBlancos.forEach((tecla) =>{

    tecla.style.backgroundColor = '#e6e6e6'
    tecla.style.setProperty('--key-shadow-orange', '#a69d91')
    tecla.style.color = '#444b5a'

  });

  operar.style.backgroundColor = '#ca5502';
  operar.style.setProperty('--key-shadow-red', '#893901')
 


});


Boton3.addEventListener("click", function () {

  switchBotones()
  Boton3.style.backgroundColor = "#00e0d1";

  // BACKGROUNDS

  cuerpo.style.backgroundColor = '#160628';
  contenedorBotones.style.backgroundColor = '#1d0934';
  pantalla.style.backgroundColor = '#1d0934';

  // COLOR DE LETRA
  
  numeros.style.color = '#ffe53d';

  contenedorBotones.style.color = '#ffe53d';
  contenedorBotones.style.setProperty ('--before-color', '#ffe53d')
  colorNumeros.style.color = '#ffe53d';
  colorTitulo.style.color = '#ffe53d';
  operar.style.color =  '#1b2428'

  // COLOR Y SOMBRAS DE LOS BOTONES DE ELIMINAR

  root.style.setProperty('--key-background-azul', '#58077d');
  root.style.setProperty('--key-shadow-azul', '#bc15f4');
  
  // PANEL DE BOTONES

  abajo.style.backgroundColor = '#1d0934';

  botonesBlancos.forEach((tecla) =>{

    tecla.style.backgroundColor = '#341c4f'
    tecla.style.setProperty('--key-shadow-orange', '#871c9c')
    tecla.style.color = '#ffe53d'

  });

  operar.style.backgroundColor = '#00e0d1';
  operar.style.setProperty('--key-shadow-red', '#6cf9f2')
 


});




