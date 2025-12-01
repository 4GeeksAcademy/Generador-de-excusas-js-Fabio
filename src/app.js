import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  console.log("Hello Rigo from the console!");

  let who = ['El perro', 'Mi abuela', 'La máquina del tiempo', 'Tu pantalón', 'La canción'];
  let action = ['se comío', 'estornudó', 'rompió', 'bailó', 'cocinó'];
  let what = ['a su hermano', 'al cartero', 'a su pez', 'a la carretera'];
  let when = ['por la mañana','ayer','antes de comer','mientras estabas duchándote']


  function getRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  
  let excuse =
    getRandom(who) +
    " " +
    getRandom(action) +
    " " +
    getRandom(what) +
    " " +
    getRandom(when);

  document.querySelector("#excuse").innerHTML = excuse;
  console.log("Excusa:", excuse);
};

