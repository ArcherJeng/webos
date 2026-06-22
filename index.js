function updateTime() {
    let currentTime = new Date().toLocaleTimeString();

    let timeTexts = document.querySelectorAll(".time");

    timeTexts.forEach((text,i) => {
        text.innerHTML = currentTime;
    });
}



setInterval(updateTime, 1000);
