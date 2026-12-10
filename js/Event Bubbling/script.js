let container = document.querySelector(".container");
let hero = document.querySelector(".hero");
let main = document.querySelector(".main");

container.addEventListener("click",(e)=>{
    e.stopPropagation();
    alert("container was clicked");
})

hero.addEventListener("click",(e)=>{
    e.stopPropagation();
    alert("hero container was clicked");
})

main.addEventListener("click",(e)=>{
    e.stopPropagation();
    alert("main container was clicked");
})