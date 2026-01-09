let screen = document.getElementById("calc-screen");
let buttons = document.querySelectorAll("button");

let currentInput = "";

buttons.forEach(button => {
button.addEventListener("click", () => {

    // CLEAR
    if (button.id === "clear") {
    currentInput = "";
    screen.innerText = "0";
    return;
    }

    // EQUALS
    if (button.id === "equals") {
    try {
        let result = eval(currentInput);
        screen.innerText = result;
        currentInput = result.toString();
    } catch {
        screen.innerText = "Error";
        currentInput = "";
    }
    return;
    }

    // NORMAL BUTTONS
    let value = button.getAttribute("data-value");
    if (!value) return;   // 🔥 MOST IMPORTANT LINE

    if (screen.innerText === "0" || screen.innerText === "Error") {
    currentInput = value;
    } else {
    currentInput += value;
    }

    screen.innerText = currentInput;
});
});