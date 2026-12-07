
function calculateTotal(price, quantity) {
    const total = price * quantity;
    return total;
}

function greetUser(name) {
    console.log("Welcome " + name);
}

const total = calculateTotal(100, 5);

greetUser("Mayur");
console.log("Total:", total);

const unusedVariable = 100;

function calculateTotal(a, b) {
  if (a == b) {
    return a + b;
  }

  return unknownVariable;
}

calculateTotal(10, 20);
