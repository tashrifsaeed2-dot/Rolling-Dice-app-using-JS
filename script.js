const DICE_FACES = [`⚀`, `⚁`, `⚂`, `⚃`, `⚄
`, `⚅`];
const diceElement = document.getElementById(`dice`);

let intervalid = null;
let isRolling = false;

function setRandomFace() {
    const randomIndex = Math.floor(Math.random() * DICE_FACES.length);
    diceElement.textContent = DICE_FACES[randomIndex];
}

function toggleRoll() {
    if(isRolling) {
        clearInterval(intervalid);
        intervalid = null;
        isRolling = false;
    } else {
        isRolling = true;
        intervalid = setInterval(setRandomFace, 50);
    }
}

diceElement.addEventListener(`click`, toggleRoll);
document.addEventListener(`DOMContentLoaded`, () => {
    setRandomFace();
});

