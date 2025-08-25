let currentInput = '';
let display = document.getElementById('result');

function appendNumber(num) {
    currentInput += num;
    display.value = currentInput;
}

function appendOperator(op) {
    currentInput += op;
    display.value = currentInput;
}

function clearResult() {
    currentInput = '';
    display.value = '';
}

function calculateResult() {
    try {
        currentInput = eval(currentInput);
        display.value = currentInput;
    } catch (e) {
        display.value = 'Error';
    }
    display.readOnly=true;
}