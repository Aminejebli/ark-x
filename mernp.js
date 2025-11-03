let a = 980;
let b = 0.18; // since 18% is 0.18
let total = a + a * b;
console.log("Total price: " + total);

for (let i = 0; i < 6; i++) {
  console.log("amine");
}
for (let i = 0; i < 6; i++) {
  console.log(i + " med");
}
for (let i = 0; i < 5; i++){
    console.log(i + "jabli");
}
for (let i = 0; i < 9; i++){
    console.log(i + "gg"

    )
}
let value = 80;
if (value >= 100){
    console.log("passed")
} else {
    console.log("u didnt ")
}


let temperature = 30;


if (temperature> 30 ){
    console.log("hot");
} else if (temperature<= 29)
    {
    console.log("warm");
}   else{
    console.log("cold");
}

function say0() {
  console.log("Hello, man");
}

say0();



function greet(name) {
  console.log("Hello, " + name + "!");
}

greet("Amine");
greet("Salma");


function greet(age) {
    console.log("the age is" + age + "!");
}
greet("21");


function multiply(a, b) { 
  return a - b;
}

console.log(multiply(2, 3)); // 6
console.log(multiply(5, 10)); // 50
console.log(multiply(5, 14)); // 50

function multiply(a, b) {
  return a * b;
  console.log("This will NOT run");
}

function multiplyByTwo(num) {
    return num * 3;
}


for (let i = 1; i <= 7; i++) {
    let result = multiplyByTwo(i);  
    console.log(result);         
}
function square(num) {
    return num * num;
}
for(let i = 1; i <= 9; i++) {
    let result = square(i);
    console.log(square(i));
}