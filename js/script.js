
let end = 29;

let degree = 18;
let conditioning = false;

function openIng() {
  if (conditioning == false) {
    conditioning = true;
    console.log("open conditioning");
    console.log("degree is: +" + degree);
  }
}

function Plusdegree() {
  if (conditioning == true && degree <= 28) {
    degree++;
    console.log("degree is: +" + degree);
  }
}
function Minesdegree() {
  if (conditioning == true && degree >= 19) {
    degree--;
    console.log("degree is: -" + degree);
  }
}

function cloceIng() {
  if (conditioning == true) {
    conditioning = false;
    console.log("cloceIng conditioning");
  }
}
