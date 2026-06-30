let modebutton= document.querySelector("#modeButton");
let body= document.querySelector("body");
let currentMode= "light";
modebutton.addEventListener("click",()=>{
    if(currentMode==="light"){
        body.style.backgroundColor="black";
        body.style.color="white";
        currentMode="dark";
    }else{
        body.style.backgroundColor="white";
        body.style.color="black";
        currentMode="light";
    }
});