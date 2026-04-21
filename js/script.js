let display = document.getElementById("display");

let current = "";
let previous = "";
let operator = "";

function updateDisplay(value) {
    display.innerText = value;
}

function pressNumber(num) {
    if(num === ('.') && current.includes('.'))return;
    
    current += num;
    updateDisplay(current);
}

function pressOperator(op) {
    if (previous && current && operator) {
        equal();
    }
    if (current === "") return;
    operator = op;
    previous = current; //save the number to type another one
    current = ""; // clear the number to type another one
    updateDisplay(operator);
}

function equal() {
    let result = 0;

    if(operator === "+") {
        result = Number(previous) + Number(current);
    } else if(operator === "-") {
        result = Number(previous) - Number(current);
    } else if(operator === "x") {
        result = Number(previous) * Number(current);
    } else if(operator === "÷") {
        if (Number(current) === 0) {
            updateDisplay("Error");
            return;
        }
        result = Number(previous) / Number(current);
    }
    updateDisplay(result);
    current = result;
    previous = "";
    operator = "";
}

function clearDisplay() {
    current = "";
    previous = "";
    operator = "";
    updateDisplay(0);
}