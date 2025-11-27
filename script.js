let body = document.querySelector("body")
let colors = ["MistyRose", "white"]
function changeColor(){
    let colorIndex = Math.floor(Math.random() * colors.length)
    body.style.backgroundColor = colors[colorIndex]
}
let bttn = document.querySelector(".bttn")
bttn.addEventListener("click", changeColor)