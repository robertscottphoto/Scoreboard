let homeScore = document.getElementById("homeScore")
let guestScore = document.getElementById("guestScore")
homeScore.textContent = 0
guestScore.textContent = 0

//Initialise Home score and establish a tally
let htally = 0
function haddOne() {
  htally += 1 
  homeScore.textContent = htally
}
function haddTwo() {
  htally += 2
  homeScore.textContent = htally
}
function haddThree() {
  htally += 3
  homeScore.textContent = htally
}
//Initialise Guest score and establish a tally

let gtally = 0
function gaddOne() {
  gtally += 1 
  guestScore.textContent = gtally
}
function gaddTwo() {
  gtally += 2
  guestScore.textContent = gtally
}
function gaddThree() {
  gtally += 3
  guestScore.textContent = gtally
}
//Print winning side

