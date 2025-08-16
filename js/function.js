// ========================================= 1-MASALA ============================================= //

function showAge(age) {
  console.log(`Sizning yoshingiz: ${age}`);
}

showAge(20);

export const exportFirstF = showAge;

// ========================================= 2-MASALA ============================================= //

function addNumbers(a, b) {
  console.log(`Yig'indi: ${a + b}`);
}
addNumbers(3, 7);

export const exportSecondF = addNumbers;

// ========================================= 3-MASALA ============================================= //

function greet(name) {
  console.log(`Salom, ${name}`);
}
greet("Ulug`bek");

export const exportGreetF = greet;

// ========================================= 4-MASALA ============================================= //

function fullName(firstName, lastName) {
  console.log(`${firstName} ${lastName}`);
}
fullName(`Ali`, `Valiyev`);

export const exportFullNameF = fullName;

// ========================================= 5-MASALA ============================================= //

function rectanglePerimetr(length, width) {
  console.log(`${(length + width) * 2}`);
}
rectanglePerimetr(5, 3);

export const exportRectangleP = rectanglePerimetr;

// ========================================= 6-MASALA ============================================= //

function triangleSides(a, b, c) {
  console.log(`Tomon a: ${a}`);
  console.log(`Tomon b: ${b}`);
  console.log(`Tomon c: ${c}`);
}
triangleSides(3, 4, 5);

export const exportTriangleV = triangleSides;

// ========================================= 7-MASALA ============================================= //

function squareNumber(num) {
  console.log(Math.pow(num, 2));
}
squareNumber(5);

export const exportSquareNum = squareNumber;

// ========================================= 8-MASALA ============================================= //

function infoAnimal(name, age) {
  console.log(`Bu ${name} ${age} yoshda`);
}
infoAnimal("Mushuk", "2");

export const exportInfoAnimal = infoAnimal;

// ========================================= 9-MASALA ============================================= //

function sayHello(text) {
  console.log(`${text}`);
}
sayHello("Salom Dunyo");

export const exportSayHelloF = sayHello;

// ========================================= 10-MASALA ============================================= //

function printNames(name1, name2, name3, name4, name5) {
  console.log(`${name1}`);
  console.log(`${name2}`);
  console.log(`${name3}`);
  console.log(`${name4}`);
  console.log(`${name5}`);
}
printNames("Ali", "Vali", "Gulbahor", "Zilola", "Javohir");

export const exportNames = printNames;
