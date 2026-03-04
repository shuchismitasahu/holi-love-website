const noBtn = document.getElementById("noBtn")

noBtn.addEventListener("mouseover", function(){

let maxX = window.innerWidth - 120
let maxY = window.innerHeight - 60

let x = Math.random() * maxX
let y = Math.random() * maxY

noBtn.style.left = x + "px"
noBtn.style.top = y + "px"

})

function nextPage(){
window.location.href="page2.html"
}

setTimeout(function(){
document.getElementById("questionBox").style.display="block"
},3000)