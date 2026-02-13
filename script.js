var n = 5 
console.log(n);

let s = "Hello, World!";
console.log(s); 

let bool= true;
console.log(bool); 

let name; 
console.log(name); 

// loops
for (let i = 0; i < 5; i ++) {
    console.log("Iteration number:", i);
} 

let count = 0;

while (count <= 3) {
    console.log("Count is:", count);
    count++;
} 

let j = 0;
do {
    console.log("Count is:", j)
    j++
}
while(j < 10) 

function greet(name) {
    console.log('Hello ' + name);

}

greet('Alice');

function add(a,b) {
    return a + b;
}

let result = add(5,10); 

console.log(result);
// Objects

const person = {
    name: 'Alice',
    age: 30,
    city: 'New York',
}

console.log(person); 

const car = {
    make: "T"
}