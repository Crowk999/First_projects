let button=document.querySelector("button")
let body =document.querySelector("body")
let mode="white"
button.addEventListener("click", ()=>{
    if(mode==="white"){
        body.classList.add("dark")
        body.classList.remove("white")
        mode="dark"
    }
    else{
        body.classList.add("white")
        body.classList.remove("dark")
        mode="white"
        
    }
})

