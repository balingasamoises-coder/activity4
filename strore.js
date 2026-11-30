// 2 const variables (one of them holds the 1 array)
const storeName = "Fresh Market";
const prices = [50, 120, 80];

// Arrow function 1
let greet = () => `Welcome to ${storeName}!`; // Template literal 1

// Arrow function 2
let getTotal = () => prices[0] + prices[1] + prices[2];

// Arrow function 3
let showSummary = () => {
  console.log(`Number of items: ${prices.length}`); // Template literal 2
  console.log(`Total price: ₱${getTotal()}`);       // Template literal 3
};

console.log(greet());
showSummary();
