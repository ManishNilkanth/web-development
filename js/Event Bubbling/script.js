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

let getRandumColor = ()=>{
    let val1 = Math.ceil(0 + Math.random() * 255);
    let val2 = Math.ceil(0 + Math.random() * 255);
    let val3 = Math.ceil(0 + Math.random() * 255);
    
    return `rgb(${val1},${val2},${val3})`;
}

setInterval(() => {
    main.style.backgroundColor = getRandumColor();
    main.style.borderRadius = "12px";
}, 2000);

let timeout = setTimeout(()=>{
    hero.style.backgroundColor = getRandumColor();
},1000)