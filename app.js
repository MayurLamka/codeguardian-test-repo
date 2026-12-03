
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
