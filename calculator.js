// Get display element
function getDisplay() {
    return document.getElementById('display');
}

// Current calculation state
let currentValue = '0';
let previousValue = '';
let operation = null;
let shouldResetDisplay = false;

// Update the display
function updateDisplay() {
    const display = getDisplay();
    display.value = currentValue;
}

// Append number to display
function appendNumber(number) {
    const display = getDisplay();
    
    if (shouldResetDisplay) {
        currentValue = '';
        shouldResetDisplay = false;
    }
    
    // Handle decimal point
    if (number === '.' && currentValue.includes('.')) {
        return;
    }
    
    // Replace initial zero unless adding decimal
    if (currentValue === '0' && number !== '.') {
        currentValue = number;
    } else {
        currentValue += number;
    }
    
    updateDisplay();
}

// Append operator
function appendOperator(op) {
    if (operation !== null && !shouldResetDisplay) {
        calculate();
    }
    
    previousValue = currentValue;
    operation = op;
    shouldResetDisplay = true;
}

// Addition function
function add(a, b) {
    return a + b;
}

// Subtraction function
function subtract(a, b) {
    return a - b;
}

// Multiplication function
function multiply(a, b) {
    return a * b;
}

// Division function
function divide(a, b) {
    if (b === 0) {
        return 'Error';
    }
    return a / b;
}

// Calculate result
function calculate() {
    if (operation === null || shouldResetDisplay) {
        return;
    }
    
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);
    let result;
    
    switch(operation) {
        case '+':
            result = add(prev, current);
            break;
        case '-':
            result = subtract(prev, current);
            break;
        case '*':
            result = multiply(prev, current);
            break;
        case '/':
            result = divide(prev, current);
            break;
        default:
            return;
    }
    
    if (result === 'Error') {
        currentValue = 'Error';
    } else {
        // Round to avoid floating point errors
        currentValue = Math.round(result * 100000000) / 100000000;
        currentValue = currentValue.toString();
    }
    
    operation = null;
    previousValue = '';
    shouldResetDisplay = true;
    updateDisplay();
}

// Clear display
function clearDisplay() {
    currentValue = '0';
    previousValue = '';
    operation = null;
    shouldResetDisplay = false;
    updateDisplay();
}

// Delete last digit
function deleteDigit() {
    if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
    } else {
        currentValue = '0';
    }
    updateDisplay();
}

// Initialize display on page load
window.onload = function() {
    updateDisplay();
};

// Optional: Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9' || key === '.') {
        appendNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if (key === 'Backspace') {
        deleteDigit();
    }
});