
let firstNumber = null;

let secondNumber = null;

let operator = null;

let line = '';



////////////////////////////////////////////////          operations          



function add(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function divide(a, b) {
    return a / b;
}



function operate(operator, a, b) {
    switch (operator) {
        case '+':
            return add(a, b);
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return divide(a, b);
        default:
            return null;
    }
}

//////////////////////////////////////////////////



let display = document.querySelector('.calculator-screen');





////////////////////////////////////////////////////////////////////////  operators

let operators = document.querySelectorAll('.operator');

operators.forEach((button) => {
    button.addEventListener('click', () => {


 


        if(firstNumber == null){
            alert("Enter a number first");
            return;
        }else if (operator != null){
            alert("Operator already selected");
            return;
        }



        operator = button.value;

        line = line + operator;

        document.querySelector('.calculator-screen').value = line;




    });
});




///////////////////////////////////////////////////////////////////////////////     numbers

let btnNum = document.querySelectorAll('.btnNum');
btnNum.forEach((button) => {
    button.addEventListener('click', () => {


        if(operator == null){

            if (firstNumber == null){
                firstNumber = '';
                console.log("firstNumber Number initialized");
            }

            firstNumber += button.value;

            console.log("First Number: " + firstNumber);

        }else{

            if (secondNumber == null){
            secondNumber = '';
            console.log("Second Number initialized");
            }

            secondNumber += button.value;
            console.log("Second Number: " + secondNumber);
        }

        line = line + button.value;
        document.querySelector('.calculator-screen').value = line;
    });
});

///////////////////////////////////////////////////////////////////////////////////  decimal point




let decimal = document.querySelector('.decimal');
decimal.addEventListener('click', () => {

  if (operator == null) {


    if (firstNumber == null) {
      firstNumber = '0';  
      line += '0';
    }


    if (firstNumber.includes('.')) {
      alert("Decimal point already added");
      return;
    }

    firstNumber += '.';
    line += '.';
    console.log("First Number after decimal: " + firstNumber);

  } else {

    if (secondNumber == null) {
      secondNumber = '0';
      line += '0';
    }

    if (secondNumber.includes('.')) {
      alert("Decimal point already added");
      return;
    }

    secondNumber += '.';
    line += '.';
  }

  document.querySelector('.calculator-screen').value = line;
});

     


/////////////////////////////////////////////////////////////////////////////////   clear

let clear = document.querySelector('.clear');
clear.addEventListener('click', () => {
 
        
          firstNumber = null;
          secondNumber = null;
          operator = null;
          isDecimalAdded = false;
          line = '';


        document.querySelector('.calculator-screen').value = '';

});



/////////////////////////////////////////////////////////////////////////////////   equal
let equal = document.querySelector('.equal');
equal.addEventListener('click', () => {


    if (secondNumber == null){

        alert("Incomplete operation");
        return;

    }


    let result = operate(operator, firstNumber, secondNumber);

     
    document.querySelector('.calculator-screen').value = result;


    console.log("Result: " + result);


    line = result.toString();
    operator = null;
    secondNumber = null;
    firstNumber =  null;




    
});
