// let fanStatus = false;
// let speed = 1;
// function openFan() {
//   if (fanStatus == false) {
//     speed = 1;
//     fanStatus = true;
//     console.log("fan open");
//   }

//   if (fanStatus == true) {
//     speed >= 3;
//     console.log(speed++);
//     if (speed == 4) {
//       console.log("fan is close");
//       fanStatus = false;
//     }
//   }
// }

let end = 29;

let degree = 18;
let conditioning = false;

function openIng() {
  if (conditioning == false) {
    conditioning = true;
    console.log("open conditioning");
    console.log("degree is: +"+ degree );
    
  }
}

function Plusdegree() {
  if (conditioning == true && degree <= 28) {
    degree++;
    console.log("degree is: +"+ degree )
    


  }
}
function Minesdegree() {
  if (conditioning == true && degree >= 19) {
    degree--;
    console.log("degree is: -"+ degree )
    


  }
}

function cloceIng() {
  if (conditioning == true) {
    conditioning = false;
    console.log("cloceIng conditioning");
    
  }
}