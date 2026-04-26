

// function signalChecker() {
//     let color = document.getElementById("colorInput").value.toLowerCase();
//     let message = document.getElementById("message");
//     if (color === "") {
//         message.innerHTML = "Please Enter a Signal Color";
//         return;
//     }
//     if (color === "red") {
//         message.innerHTML = "Must Stop";
//     }
//     else if (color === "yellow") {
//         message.innerHTML = "Ready To Move";
//     }
//     else if (color === "green") {
//         message.innerHTML = "Move Now";
//     }
//     else {
//         message.innerHTML =
//             "Invalid Color! Please Enter Colors that display on Signals (Red, Yellow, Green)";
//     }
// }

function signalChecker() {
    let color = document.getElementById("colorInput").value.toLowerCase().trim();
    let message = document.getElementById("message");

    let red = document.getElementById("redLight");
    let yellow = document.getElementById("yellowLight");
    let green = document.getElementById("greenLight");

    // Reset lights
    red.classList.remove("active");
    yellow.classList.remove("active");
    green.classList.remove("active");

    if (color === "") {
        message.innerHTML = "Write any Signal color!";
        return;
    }

    if (color === "red") {
        message.innerHTML = "Must Stop";
        red.classList.add("active");
    }
    else if (color === "yellow") {
        message.innerHTML = "Ready To Move";
        yellow.classList.add("active");
    }
    else if (color === "green") {
        message.innerHTML = "Move Now";
        green.classList.add("active");
    }
    else {
        message.innerHTML = "Invalid Color!";
    }
}