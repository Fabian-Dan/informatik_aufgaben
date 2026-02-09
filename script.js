const geldText = document.getElementById("geld");
const zieheArmButton = document.getElementById("ziehe-arm");
const walzen1 = document.getElementById("1");
const walzen2 = document.getElementById("2");
const walzen3 = document.getElementById("3");

let geld = 10;
let lastTime = Date.now() - 10000;
const cooldown = 3000;

zieheArmButton.onclick = () => {
    if (Date.now() - lastTime < cooldown) return;
    lastTime = Date.now();

    const roll = new Audio('roll.mp3');
    roll.play();

    --geld;
    showCash();

    let spins = 0;

    function recurse() {
        walzen1.innerText = rand();
        walzen2.innerText = rand();
        walzen3.innerText = rand();
        ++spins;
        if (spins >= 3) {
            if (walzen1.innerText === walzen2.innerText && walzen2.innerText === walzen3.innerText) {
                geld += 100;
                showCash();
                const win = new Audio('win.mp3');
                win.play();
            }
            if (geld <= 0) {
                geld = 10;
                const lose = new Audio('lose.mp3');
                lose.play();
            }
            showCash();
            return;
        }
        setTimeout(recurse, 500);
    }

    recurse();
}

const rand = () => emoji[Math.round(Math.random() * 4)];

const emoji = ["🎰", "🎲", "🪙", "🔔", "⭐"];

function showCash() {
    geldText.innerText = `Geld = ${geld}€`;
}

geldText.innerText = `Geld = ${geld}€`;