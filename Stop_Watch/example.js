let hour=0;
let min=0;
let sec=0;
let timer=null;

let hourDis=document.querySelector(".hour");
let minDis=document.querySelector(".min");
let secDis=document.querySelector(".sec");

const strBtn=document.querySelector(".start");
const stpBtn=document.querySelector(".stop");
const resetBtn=document.querySelector(".reset")

strBtn.addEventListener("click", ()=>{
    if(timer===null){
        timer=setInterval(updateTime, 1000);
    }
});

stpBtn.addEventListener("click", ()=>{
    clearInterval(timer);
    timer=null;
});

const updateTime=()=>{
    sec++;
    if(sec===60){
        sec=0;
        min++;
    }
    if(min===60){
        min=0;
        hour++;
    }
    hourDis.textContent=hour.toString().padStart(2, "0");
    minDis.textContent=min.toString().padStart(2,"0");
    secDis.textContent=sec.toString().padStart(2, "0");
}

resetBtn.addEventListener("click", ()=>{
    clearInterval(timer);
    timer=null;
    hour=0;
    min=0;
    sec=0;
    hourDis.textContent="00";
    minDis.textContent="00";
    secDis.textContent="00";
});
