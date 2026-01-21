function calculate() {
    let num1 = Number(document.getElementById(`num-one`).value)
    let num2 = Number(document.getElementById(`num-two`).value)
    let total = 0;

    if(document.getElementById(`boxAdd`).checked) 
        total = num1 + num2;
    else if (document.getElementById(`boxSubtract`).checked) 
        total = num1 - num2;
    else if (document.getElementById(`boxMultiply`).checked) 
        total = num1 * num2;
    else 
        total = num1 / num2;

    document.getElementById(`resultArea`).innerHTML = `Result: ${total}`

}