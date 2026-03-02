const redBtn = document.querySelectorAll(".traffic-button")[0];
const yellowBtn = document.querySelectorAll(".traffic-button")[1];
const greenBtn = document.querySelectorAll(".traffic-button")[2];
const redLight = document.querySelector(".red");
const yellowLight = document.querySelector(".yellow");
const greenLight = document.querySelector(".green");
function turnOffAll(){
    redLight.classList.remove("active");
    yellowLight.classList.remove("active");
    greenLight.classList.remove("active");
}
redBtn.onclick = () =>{
    turnOffAll();
    redLight.classList.add("active");
}
yellowBtn.onclick = () =>{
    turnOffAll();
    yellowLight.classList.add("active");
}
greenBtn.onclick = () =>{
    turnOffAll();
    greenLight.classList.add("active");
}