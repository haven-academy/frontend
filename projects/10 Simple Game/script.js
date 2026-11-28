const game = document.getElementById("game");
const dino = document.getElementById("dino");
const scoreText = document.getElementById("score");
const gameOverText = document.getElementById("gameOver");

const GAME_WIDTH = 900;
const GROUND = 4;

let gameRunning = false;

let score = 0;

let velocityY = 0;
let gravity = 0.8;
let jumpPower = 15;

let dinoY = GROUND;

let obstacles = [];

let lastSpawn = 0;

let speed = 7;

function resetGame(){

    score=0;

    speed=7;

    dinoY=GROUND;

    velocityY=0;

    scoreText.innerHTML="0";

    obstacles.forEach(o=>o.remove());

    obstacles=[];

}

function startGame(){

    resetGame();

    gameRunning=true;

    gameOverText.style.display="none";

}

function endGame(){

    gameRunning=false;

    gameOverText.style.display="block";

    gameOverText.innerHTML="GAME OVER<br><br>Press SPACE";

}

document.addEventListener("keydown",e=>{

    if(e.code!=="Space") return;

    e.preventDefault();

    if(!gameRunning){

        startGame();

        return;
    }

    if(dinoY===GROUND){

        velocityY=jumpPower;
    }

});

function spawnObstacle(){

    const c=document.createElement("div");

    c.className="cactus";

    c.style.left=GAME_WIDTH+"px";

    game.appendChild(c);

    obstacles.push(c);

}

function updateDino(){

    velocityY-=gravity;

    dinoY+=velocityY;

    if(dinoY<GROUND){

        dinoY=GROUND;

        velocityY=0;
    }

    dino.style.bottom=dinoY+"px";
}

function updateObstacle(){

    if(performance.now()-lastSpawn>1200+Math.random()*800){

        spawnObstacle();

        lastSpawn=performance.now();
    }

    obstacles.forEach((obs,index)=>{

        let x=parseFloat(obs.style.left);

        x-=speed;

        obs.style.left=x+"px";

        if(x<-40){

            obs.remove();

            obstacles.splice(index,1);

            score++;

            scoreText.innerHTML=score;

            if(score%10===0){

                speed+=0.4;
            }

        }

        const d=dino.getBoundingClientRect();
        const o=obs.getBoundingClientRect();

        if(

            d.left<o.right &&
            d.right>o.left &&
            d.top<o.bottom &&
            d.bottom>o.top

        ){

            endGame();

        }

    });

}

function loop(){

    if(gameRunning){

        updateDino();

        updateObstacle();

    }

    requestAnimationFrame(loop);

}

loop();