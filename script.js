const plane = document.querySelector(".plane");
const box = document.querySelector(".box");
let stepPlane = 0;
const innerWidth = window.innerWidth;
let isRight = true;
let stepBox = 100;
const innerHeight = window.innerHeight;
const sub = document.querySelector(".sub");
let isStart = false;
let timerPlane = null;
let timerBox = null;

function startPlane() {
    timerPlane = setInterval(() => {
        if (isRight) {
            stepPlane++;
            plane.style.left = stepPlane + "px";

            if (innerWidth == stepPlane + 300) {
                isRight = false;
                plane.style.transform = "scaleX(1)";
            }

            if (innerWidth/2 == stepPlane + 300) {
                startBox();
            }
        }

        else {
            stepPlane--;
            plane.style.left = stepPlane + "px";

            if (0 == stepPlane) {
                box.style.display = "none";
                isRight = true;
                plane.style.transform = "scaleX(-1)";
            }
        }
    }, 1)
}

function startBox() {
    box.style.display = "block";
    timerBox = setInterval(() => {
        stepBox++;
        box.style.top = stepBox + "px";

        if (stepBox == 700) {
            clearInterval(timerBox);
            stepBox = 100;
        }
    }, 1)
}

sub.addEventListener("click", () =>{
    if (!isStart) {
        isStart = true;
        sub.innerHTML = "Стоп";
        startPlane();
    }

    else {
        clearInterval(timerPlane);
        clearInterval(timerBox);
        stepPlane = 0;
        plane.style.left = stepPlane + "px";
        stepBox = 100;
        box.style.top = stepBox + "px";
        box.style.display = "none";
        sub.innerHTML = "Запуск";
        isStart = false;
    }
});

