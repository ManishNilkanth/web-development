let boxes = document.getElementsByClassName("box");
let box1 = document.getElementById("box1");
let box2 = document.getElementById("box2");
let box3 = document.querySelector("#box3");
let box4 = document.querySelector("#box4");
let boxDesign = document.querySelectorAll(".box");
let container = document.querySelector(".container");
for(let i = 0; i < boxes.length; i++)
{
    boxes[i].style.backgroundColor = "red";
    boxes[i].style.borderRadius = "20px";
}

boxDesign.forEach((e)=>{
    e.style.backgroundColor = "green";
})

box1.style.backgroundColor = "black";

let hero = document.createElement("div");

hero.setAttribute("class","hero");

hero.style.backgroundColor = "green";

hero.style.border = "2px solid black";
hero.innerText = "this is good";
hero.style.height = "200px";
hero.style.width = "200px";

let p = document.createElement("p");

p.innerText = "this is pera created";
hero.appendChild(p);

hero.innerHTML = "<h2>Hello</h2><p>Welcome!</p>";

container.before(hero);