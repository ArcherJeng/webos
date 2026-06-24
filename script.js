import { App } from "./app.js";


function updateTime() {
    let currentTime = new Date().toLocaleTimeString();

    let timeTexts = document.querySelectorAll(".time");

    timeTexts.forEach((text,i) => {
        text.innerHTML = currentTime;
    });
}



setInterval(updateTime, 1000);


let godot = new App("godot","index.icon.png");

godot.onOpen();
