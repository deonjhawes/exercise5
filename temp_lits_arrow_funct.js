// TODO: Create a multiline string using template literals
const myMultilineString = `
    hi World!
    its a beautiful sunny day.
    have fun.
`;

console.log(myMultilineString);

// TODO: Create a function that uses template literals for HTML generation
function generateList(cars) {
  return `
        <ul>
            ${cars.map(
                (car) => `
                <li>${car}</li>`
              )
              .join("")}
       </ul>
    `;
}

const cars = ["lamborghini", "BMW", "ferrari"];
console.log(generateList(cars));

// TODO: Convert regular functions to arrow functions
function add(a, b) {
  return a + b;
}

function getGreeting() {
  return "hiiiiii!";
}

console.log("Add:", add(10, 35));
console.log("Greet:", getGreeting("Hiiiiii!"));

const addArrowFunction = (a, b) => a + b;
const getGreetingArrowFunction = () => "How have you been?";

console.log("Add:", addArrowFunction(8, 23));
console.log("Greet:", getGreetingArrowFunction("How have you been?"));

// TODO: Use arrow functions with array methods
const scores = [86, 69, 21, 89, 26, 11];

const highScores = scores.filter((score) => score > 60);

console.log(highScores);
