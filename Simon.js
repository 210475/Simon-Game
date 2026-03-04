let gameseq=[];
let userseq=[];
let btn=["red","yellow","green","purple"];

let started =false;
let level=0;

let h2=document.querySelector("h2");

document.addEventListener("keydown",function(){
    if(started==false){
    console.log("game is started");
    started=true;
     levelup();
    }
   
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function()  {
        
    btn.classList.remove("flash");
    },250);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function()  {
        
    btn.classList.remove("userflash");
    },250);
}

function levelup(){
    userseq=[];
  level++;
   h2.innerText=`Level ${level}`;
   //random btn choose
   let ranIdx=Math.floor(Math.random()*btn.length);
   let randcolor=btn[ranIdx];
   let randbtn=document.querySelector(`.${randcolor}`);
gameseq.push(randcolor);
console.log(gameseq);
   gameFlash(randbtn);
}
 function checkAns(idx){
//   console.log("curr level:",level);
// let idx=level-1;
if(userseq[idx]===gameseq[idx]){
  if(userseq.length==gameseq.length){
    setTimeout(levelup,1000);
    // levelup();
  }
}else{
    h2.innerHTML=`Game over! your score was<b>${level}</b><br>press any key to start.`;
    document.querySelector("body").style.backgroundColor="red";
    setTimeout(function (){
      document.querySelector("body").style.backgroundColor="white";  
    },150);
    reset();  
}
 }



function btnpress(){

    // console.log(this);
    let btn=this;
    userFlash(btn);

   let userColor=btn.getAttribute("id");
   userseq.push(userColor);
   checkAns(userseq.length-1);
}

let allbtn=document.querySelectorAll(".btn");
for(let btn of allbtn){
    btn.addEventListener("click",btnpress);
}

function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}



