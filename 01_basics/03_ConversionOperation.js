//let age = 33

// console.log(typeof age);
// console.log(typeof (age));

//let isString = String(age)
// console.log(isString);
// console.log(typeof isString);

// let isBoolean = true
// let isBoolean = Boolean(0)
// let isBoolean = Boolean("trupti")// is is given true//here the string is present but the Boolean type is given is the boolean
//let isBoolean = Boolean("")// it is given the false 
// console.log(isBoolean);
// console.log(typeof isBoolean);

//----for boolean----

// 1 ==> true
// 0 ==> false
// ""==> false
// "trupti"==>true


// let score = 0
// let isNumber = Number(score);//type of ma number j aavse
// console.log(score);
// console.log(typeof isNumber);

// if number ma 0 karisu to pn number aavse

// let score = undefined
// let isNumber = Number(score);//type of ma number j aavse
// console.log(isNumber);// ahiya ae NaN print karse
// // NaN => not a number
// console.log(typeof isNumber);//undefine ne pn number j print karse

// let score = null
// let isNumber = Number(score);//type of ma number j aavse
// console.log(isNumber);
// console.log(typeof isNumber);

// let score = "trupti"
// let isNumber = Number(score);//type of ma number j aavse
// console.log(isNumber);
// console.log(typeof isNumber);
// //string nd undefine ma NaN aavse null ma 0 print karse


// ------------operator-----------------
let value = 3
let negvalue = (-value)
// console.log(negvalue);

// basic math operations

// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2/2);
// console.log(2%2);//modulus operator
// console.log(2**3);//exponent operator / power operator

// let str1 = "trupti"
// let str2 = "panchal"
// let str3 = str1 + " " + str2
// console.log(str3);

// console.log("1"+2);
// console.log(1+"2");
// console.log("1"+2+2);//first string che 1+2=12 and then 12+2=122
// console.log(1+2+"2");//first number che 1+2=3 and then 3+2=32
// console.log((3*4)+5/3);


// console.log(true);
// console.log(+true)//1 just because of the + sign it will convert into number
// console.log(+false)//0 just because of the + sign it will convert into number
// console.log(+"")//0 just because of the + sign it will convert into number

// let gameCounter = 100
// gameCounter++//increment operator
// console.log(gameCounter);
// gameCounter--//decrement operator
// console.log(gameCounter);


let x = 3;
const y = x++;

console.log(x,y);

console.log(`x:${x}, y:${y}`);
// Expected output: "x:4, y:3"

let a = 3;
const b = ++a;

console.log(`a:${a}, b:${b}`);
// Expected output: "a:4, b:4"
