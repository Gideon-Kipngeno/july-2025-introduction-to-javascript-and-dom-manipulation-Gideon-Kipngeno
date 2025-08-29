// Part 1: Variables & Conditionals

let userName = "Alex";
let userAge = 20;

if (userAge >= 18) {
  console.log(`${userName} is an adult.`);
} else {
  console.log(`${userName} is a minor.`);
}

// Part 2: Custom Functions

// Function to greet the user
function greetUser() {
  let message = `Hello, ${userName}! You are ${userAge} years old.`;
  displayMessage(message);
}

// Function to display even numbers from 1 to 10
function showEvenNumbers() {
  let evens = [];
  for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
      evens.push(i);
    }
  }
  displayMessage("Even numbers from 1 to 10: " + evens.join(", "));
}

// Part 3: Loops

function listFruits() {
  let fruits = ["Apple", "Banana", "Cherry", "Mango"];
  let list = "Fruit List:<br>";
  
  // For loop
  for (let i = 0; i < fruits.length; i++) {
    list += `- ${fruits[i]}<br>`;
  }

  // While loop (demonstration)
  let counter = 0;
  while (counter < 1) {
    list += "<em>That's a tasty list</em>";
    counter++;
  }

  displayMessage(list);
}

// Part 4: DOM Interactions

// Reusable function to update the DOM
function displayMessage(message) {
  const outputDiv = document.getElementById("output"); // DOM Interaction 1
  outputDiv.innerHTML = message;                        // DOM Interaction 2
  outputDiv.style.border = "1px solid #ccc";           // DOM Interaction 3
}
