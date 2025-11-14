let userSeq = [];
let gameSeq = [];
let level = 0;
let started = false;
let btns = ["orange", "blue", "green", "yellow"];

document.addEventListener("keypress", function () {
    if (!started) {
        started = true;
        levelUp();
    }
});

function levelUp() {
    userSeq = [];
    level++;
    let h3 = document.querySelector("h3");
    h3.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    gameSeq.push(randColor);
    let btn = document.getElementById(randColor);
    flash(btn);
}

function flash(btn) {
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 200);
}

let boxes = document.querySelectorAll(".box");
boxes.forEach(box => {
    box.addEventListener("click", function () {
        let userColor = box.getAttribute("id");
        userSeq.push(userColor);
        flash(box);
        checkAns(userSeq.length - 1);
    });
});

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        gameOver();
    }
}

function gameOver() {
    let h3 = document.querySelector("h3");
    h3.innerText = `Game Over! Score: ${level}`;
    document.body.style.backgroundColor = "red";
    setTimeout(() => {
        document.body.style.backgroundColor = "white";
    }, 200);
    reset();
}

function reset() {
    level = 0;
    gameSeq = [];
    started = false;
}
