const menu = document.getElementById("menu");
const game = document.getElementById("game");
const popup = document.getElementById("popup");
const title = document.getElementById("title");
const text = document.getElementById("text");

const player = document.getElementById("player");

let x = 50;
let y = 50;

function startGame(){
    menu.style.display="none";
    game.style.display="block";
}

function closePopup(){
    popup.style.display="none";
}

function showMessage(name,message){
    title.innerHTML=name;
    text.innerHTML=message;
    popup.style.display="block";
}

// Keyboard movement
document.addEventListener("keydown",(e)=>{

    const speed = 12;

    if(e.key==="ArrowUp" || e.key==="w"){
        y-=speed;
    }

    if(e.key==="ArrowDown" || e.key==="s"){
        y+=speed;
    }

    if(e.key==="ArrowLeft" || e.key==="a"){
        x-=speed;
    }

    if(e.key==="ArrowRight" || e.key==="d"){
        x+=speed;
    }

    x=Math.max(0,Math.min(window.innerWidth-45,x));
    y=Math.max(0,Math.min(window.innerHeight-45,y));

    player.style.left=x+"px";
    player.style.top=y+"px";

});

document.getElementById("helmet").onclick=()=>{

showMessage(
"🏎️ Racing Helmet",
"Happy Birthday Carlos! Every champion starts with a helmet... and today YOU are the Birthday Champion! 🏆"
);

}

document.getElementById("record").onclick=()=>{

document.getElementById("record").style.transform="rotate(1080deg)";

showMessage(
"💿 Vinyl Collection",
"Imagine your favorite record playing right now. I hope this year is filled with amazing music and even better memories. 🎵"
);

}

document.getElementById("gift").onclick=()=>{

showMessage(
"🎁 Your Gift",
"I couldn't buy you something expensive, so I made this instead. I hope it makes you smile because you deserve an amazing birthday. ❤️"
);

confetti();

}

document.getElementById("trophy").onclick=()=>{

showMessage(
"🏆 Achievement Unlocked!",
"Birthday Champion!\n\n+100 Happiness\n+999 Awesome Points"
);

}

document.getElementById("leek").onclick=()=>{

showMessage(
"🌱 Secret Found!",
"You found Miku's hidden leek! 🎉"
);

}

document.getElementById("hat").onclick=()=>{

showMessage(
"🎩 Secret Found!",
"Hee-hee! You found the hidden fedora. 🕺"
);

}

// Confetti
function confetti(){

for(let i=0;i<120;i++){

let piece=document.createElement("div");

piece.style.position="fixed";
piece.style.left=Math.random()*100+"vw";
piece.style.top="-20px";
piece.style.width="8px";
piece.style.height="12px";
piece.style.background=`hsl(${Math.random()*360},100%,50%)`;
piece.style.pointerEvents="none";
piece.style.zIndex="999";

document.body.appendChild(piece);

let fall=Math.random()*4+3;

piece.animate([
{
transform:"translateY(0px) rotate(0deg)"
},
{
transform:`translateY(110vh) rotate(${Math.random()*720}deg)`
}
],{
duration:fall*1000,
iterations:1
});

setTimeout(()=>{
piece.remove();
},fall*1000);

}

}
