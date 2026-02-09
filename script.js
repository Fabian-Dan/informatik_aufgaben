const geldText = document.getElementById("geld");
const zieheArmButton = document.getElementById("ziehe-arm");
const walzen1 = document.getElementById("1");
const walzen2 = document.getElementById("2");
const walzen3 = document.getElementById("3");

let geld = 1;
let lastTime = Date.now() - 10000;
const cooldown = 3000;

zieheArmButton.onclick = () => {
    if (Date.now() - lastTime < cooldown) return;
    lastTime = Date.now();

    const audio = new Audio('https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3');
    audio.play();

    --geld;
    showCash();

    let spins = 0;

    function recurse() {
        walzen1.innerText = rand();
        walzen2.innerText = rand();
        walzen3.innerText = rand();
        ++spins;
        if (spins >= 3) return;
        setTimeout(recurse, 500);
    }

    recurse();

    if (walzen1.innerText === walzen2.innerText && walzen2.innerText === walzen3.innerText) {
        geld += 100;
        showCash();
    }

    if (geld <= 1) geld = 10;
}

const rand = () => Math.round(Math.random() * 4) + 1;

function showCash() {
    geldText.innerText = `Geld = ${geld}€`;
}

geldText.innerText = `Geld = ${geld}€`;