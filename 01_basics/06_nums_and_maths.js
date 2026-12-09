const number = 400;
// console.log(number);
const anotherNumber = new Number(100)
// console.log(anotherNumber);

// console.log(number.toString())
// console.log(number.toString().length)
// console.log(number.toString(2))//binary

const num = 123.456789;
// console.log(num.toFixed());
// console.log(num.toFixed(2));
// console.log(num.toFixed(1));

console.log(num.toPrecision(5));//return the number with specified length

const otherNumber = 1000000000;
// console.log(otherNumber.toLocaleString());//some time it format in us 
// console.log(otherNumber.toLocaleString("en-IN"));//Indian format

// console.log(otherNumber.toExponential(6))

//---------------maths opeations------------------------


// console.log(Math.abs(-4));//returns the absolute value of a number (-4)==>4
// console.log(Math.abs(5))
// console.log(Math.round(4.5));//returns the value of a number rounded to the nearest integer
// console.log(Math.ceil(4.1));//returns the value of a number rounded up to the nearest integer
// console.log(Math.floor(4.9));//returns the value of a number rounded down to the nearest integer
// console.log(Math.min(0, 150, 30, 20, -8, -200));//returns the number with the lowest value
// console.log(Math.max(0, 150, 30, 20, -8, -200));//returns the number with the highest value


// console.log(Math.random()*10);//returns a random number between 0 (inclusive), and 1 (exclusive)
// console.log(Math.floor(Math.random()*10))
// cosole.log(Math.floor(Math.random()*10)+1)//returns a random number between 1 and 10

// const min = 1;
// const max = 6;
// console.log(Math.floor(Math.random() * (max -min + 1) +min))
//random = 0
//(max=6 - min=1 + 1) = 6
//random * 6 = 0 // thats way we get 0 to 5
//random * 6 + min = 1 // thats way we get 1 to 6