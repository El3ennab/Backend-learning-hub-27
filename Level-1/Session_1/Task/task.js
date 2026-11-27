/*
I wrote this code to simulate some sort of story where a guy named Ahmed orders a pizza and
Khaled the delivery guy is trying to deliver it ASAP.
 */

// ==========================================
// 1️⃣ Values & Variables
// ==========================================

let studentName = "Ahmed";
const pizzaFlavor = "Pepperoni";
console.log(studentName);


// ==========================================
// 2️⃣ Data Types
// ==========================================

let hungerLevel = 10, isPizzaHot = true, deliveryAddress = "Khanka";
console.log(typeof hungerLevel);
console.log(typeof isPizzaHot);
console.log(typeof deliveryAddress);


// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================

let pizzaCost = Number("85"), tip = 15 + Number(true);


// ==========================================
// 4️⃣ Basic Operators
// ==========================================

let totalBill = pizzaCost + tip, minutesWaiting = 45 + 15;
if (minutesWaiting % 2 == 0){
    console.log("Even");
} else {
    console.log("Odd");
}


// ==========================================
// 5️⃣ Operator Precedence
// ==========================================
let naiveSum = 2 + 3 * 4 - 1; // outputs 13 because 3 * 4 is evaluated first.
let bracketSum = (2 + 3) * (4 - 1);  // outputs 15 because brackets are evaluated first.
console.log(naiveSum, bracketSum);



// ==========================================
// 6️⃣ If / Else Statements
// ==========================================

if (isPizzaHot && hungerLevel > 7){
    console.log("OPEN THE DOOR AND SPRINT");
} else if (hungerLevel >= 5 && hungerLevel <= 7){
    console.log("walk, you have dignity");
} else {
    console.log("Order sushi next time");
}


// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================

let isHungry = hungerLevel > 5; // returns a boolean value (true in this case)
if (hungerLevel > 5){
    //this block of code is executed if the condition is true
}


// ==========================================
// 8️⃣ Strings
// ==========================================

console.log(pizzaFlavor.toUpperCase());
console.log(pizzaFlavor.length);
pineapple = !pizzaFlavor.includes("Pepper");
console.log("Did I order pineapple?", pineapple);


// ==========================================
// 9️⃣ Template Literals
// ==========================================

console.log(`${studentName} ordered a ${pizzaFlavor} pizza. It cost him ${totalBill} pounds and he waited for ${minutesWaiting} minutes`);


// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================

const toppings = ["Sauce", "Mozzarella", "Pepperoni"];
const order = {
    customer: studentName,
    flavor: pizzaFlavor,
    isDelivered: false
}
order.isDelivered = true;


// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================

function calculateTotal1(price, tip){
    return price + tip; //returns the total cost of the order
}
const calculateTotal2 = (price, tip) => price + tip;
console.log(calculateTotal1(pizzaCost, tip), calculateTotal2(pizzaCost, tip));


// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================

const stops = ["Ahmed", "Sara", "Mona", "Tarek"];
for (const stop of stops){
    console.log(`Delivering to ${stop}...`);
    if (stop == "Ahmed") break;

}


// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================

//comments added above :)


// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
