import { setupGround, updateGround } from "./ground.js";
import { getDinoRect, setDinoLose, setupDino , updateDino } from "./dino.js";
import { getCactusRects, setupCactus, updateCactus } from "./cactus.js";

const worldElem  = document.querySelector("[data-world]");
const scoreElem = document.querySelector("[data-score]");
const highestScore = document.querySelector("[data-prev-score]");
const startScreenText = document.querySelector(".start-screen");



const WORLD_WIDTH = 100;
const WORLD_HEIGHT = 30;
const SPEED_SCALE_INCREMENT = 0.00001;


let lastTime;
let speedScale;
let score;

setPixelToWorldScale();
checkHighestScoreDisplay();

window.addEventListener("resize"  , setPixelToWorldScale);

document.addEventListener("keydown" , handleStartGame , { once : true });


function setPixelToWorldScale() {

let worldToPixelScale;

if(window.innerWidth / window.innerHeight <  WORLD_WIDTH / WORLD_HEIGHT) {
     
    worldToPixelScale = window.innerWidth / WORLD_WIDTH

}else {
     worldToPixelScale = window.innerHeight / WORLD_HEIGHT;
}


worldElem.style.width = `${WORLD_WIDTH * worldToPixelScale}px`;
worldElem.style.height = `${WORLD_HEIGHT * worldToPixelScale}px`;

}

function update(time) {

if(lastTime == null) {

lastTime = time;
window.requestAnimationFrame(update);
return;
}

const delta = time - lastTime;
updateGround(delta , speedScale);
updateDino(delta , speedScale);
updateSpeedScale(delta);
updateScore(delta);
updateCactus(delta , speedScale);

if(checkLose()) return handleLoseGame();

lastTime = time;
window.requestAnimationFrame(update);
}

function updateScore(delta) { 

score += delta * 0.01; 
scoreElem.textContent  = `Current-Score: ${Math.floor(score)}`;

}

function checkLose() { 
    const dinoRect = getDinoRect();
    return getCactusRects().some(rect => isCollision (rect , dinoRect));
}

function isCollision(rect1 ,rect2) {
     
return (
rect1.left < rect2.right &&
rect1.top < rect2.bottom && 
rect1.right > rect2.left &&
rect1.bottom > rect2.top 

)

}

function updateSpeedScale(delta) {
    
    speedScale += delta * SPEED_SCALE_INCREMENT;
}

function handleLoseGame() { 
    setDinoLose();
     
    const currentScore = Number(scoreElem.textContent.split(": ")[1]);
    const highScore = Number(highestScore.textContent.split(": ")[1])

     if(highScore == 0 || highScore < currentScore)  {
         highestScore.textContent = `Highest-Score: ${currentScore}`;
     }

    setTimeout(() =>  {
         document.addEventListener("keydown" , handleStartGame , {once : true});
         startScreenText.classList.remove("hide");
    }  , 100)

}

function handleStartGame() {
lastTime = null;
speedScale = 1;
score = 0;

if(Number(highestScore.textContent.split(": ")[1]) != 0) { 

highestScore.classList.remove("hide");

}

startScreenText.classList.add("hide");
setupGround();
setupDino();
setupCactus();
window.requestAnimationFrame(update);

}


function checkHighestScoreDisplay() {
     
const highScore = Number(highestScore.textContent.split(": ")[1]);

if(highScore == 0) {
     highestScore.classList.add("hide");
}

}

