"use strict";

const title = document.querySelector(".title");
const cat = document.querySelector(".cat-img");

const yesBtn = document.querySelector(".btn--yes");
const noBtn = document.querySelector(".btn--no");

const buttons = document.querySelector(".buttons");

const gallery = document.querySelector(".gallery");

const messages = [
    "No",
    "Are you sure?",
    "Really?",
    "Please? 🥺",
    "Don't do this 😭",
    "I'll cry... 💔"
];

let count = 0;

yesBtn.addEventListener("click", () => {

    title.innerHTML = "YAYYYY!! ❤️🥰";

    cat.src = "img/cat-yes.jpg";

    buttons.classList.add("hidden");

});

noBtn.addEventListener("click", () => {

    count++;

    if(count > 5) count = 5;

    cat.src = `img/cat-${count}.jpg`;

    noBtn.innerHTML = messages[count];

    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);

    yesBtn.style.fontSize = currentSize * 1.3 + "px";

    yesBtn.style.padding =
        (15 + count * 8) + "px " +
        (35 + count * 15) + "px";

    if(count >= 3){

        const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
        const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

        noBtn.style.position = "fixed";
        noBtn.style.left = x + "px";
        noBtn.style.top = y + "px";
    }
});