const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => b === 0 ? "Error! Division by zero." : a / b;

function showMenu() {
  console.log("\nSelect operation:");
  console.log("1. Add");
  console.log("2. Subtract");
  console.log("3. Multiply");
  console.log("4. Divide");
  console.log("q. Quit");
}

function calculator() {
  showMenu();
  rl.question("Enter choice: ", (choice) => {
    if (choice.toLowerCase() === 'q') {
      rl.close();
      return;
    }

    if (['1', '2', '3', '4'].includes(choice)) {
      rl.question("Enter first number: ", (num1) => {
        rl.question("Enter second number: ", (num2) => {
          const n1 = parseFloat(num1);
          const n2 = parseFloat(num2);

          if (isNaN(n1) || isNaN(n2)) {
            console.log("Invalid input. Please enter numeric values.");
          } else {
            switch (choice) {
              case '1': console.log(`${n1} + ${n2} = ${add(n1, n2)}`); break;
              case '2': console.log(`${n1} - ${n2} = ${subtract(n1, n2)}`); break;
              case '3': console.log(`${n1} * ${n2} = ${multiply(n1, n2)}`); break;
              case '4': console.log(`${n1} / ${n2} = ${divide(n1, n2)}`); break;
            }
          }
          calculator();
        });
      });
    } else {
      console.log("Invalid Input");
      calculator();
    }
  });
}

calculator();
