const hourHand = document.querySelector(".hour");
const minuteHand = document.querySelector(".minute");
const secondHand = document.querySelector(".second");

const digitalTime = document.getElementById("digital-time");
const digitalDate = document.getElementById("digital-date");

function updateClock() {
    const now = new Date();

    const sec = now.getSeconds();
    const min = now.getMinutes();
    const hr = now.getHours();

    secondHand.style.transform = `translateX(-50%) rotate(${sec * 6}deg)`;
    minuteHand.style.transform = `translateX(-50%) rotate(${min * 6}deg)`;
    hourHand.style.transform = `translateX(-50%) rotate(${hr * 30 + min/2}deg)`;

    digitalTime.textContent = now.toLocaleTimeString();
    digitalDate.textContent = now.toDateString();
}

setInterval(updateClock, 1000);
updateClock();