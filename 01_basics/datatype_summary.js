// 2 type of datatype

// 1.primitives datatype total 7 types ==> string, number, boolean, null, undefined, symbol, bigInt

// let name = "trupti"//string
// console.log(name);
// console.log(typeof (name));

// let age = 33//number
// console.log(age);
// console.log(typeof (age));

// let isMarried = true//boolean
// console.log(isMarried);
// console.log(typeof (isMarried));

// let children = null//null
// console.log(children);
// console.log(typeof (children));

// let address;//undefined
// console.log(address);
// console.log(typeof (address));

// let id = Symbol("id")//symbol
// console.log(id);
// console.log(typeof (id));

// let Id = Symbol("123")//symbol
// let anotherId = Symbol("123")//symbol
// console.log(Id === anotherId);//false

// let bigNumber = 123456789012345678901234567890n;//bigint
// console.log(bigNumber);
// console.log(typeof (bigNumber));

// 2. reference datatype total 3 type ==> array,object,funtion

// let fruits = ["apple", "banana", "mango"]//array
// console.log(typeof (fruits));//object

// let person = {
//     name: "trupti",
//     age: 33,
//     isMarried: false
// }
// console.log(typeof (person));//object

// let isFuntion = function(){
//     console.log("this is function");
// }
// console.log(typeof (isFuntion));//object function


// ***************stack and heap memory***************

// stack memory ==> primitive datatype store in stack memory

// heap memory ==> reference datatype store in heap memory

// let myYoutubename = "trupti@gmail.com"
// let anotherName = myYoutubename
// anotherName = "khushi@gmail.com"
// console.log(myYoutubename);//trupti@gmail.com 
//jyare anothername ma data change kariyu to myyoutube ma effect ny thy
// console.log(anotherName);//khushi@gmail.com

// stack memory ma data copy thay nd aema change thay to original data ma koi effect nathi thato

// stack memory
// |________|
// |________|
// |________|
// |________|// myyoutubename //anothername ma biju name aayu to original ma koi effect na thy 
// |________|// anotherName //myyoutubename
// |________|// myyoutubename //trupti@gmail.com

// let userOne ={
//     email:"trupti@gmail.com",
//     upiId:"trupti@okicici"
// }
// // console.log(userOne.email);
// userOne.email = "khushi@gmail.com"
// userOne.upiId = "khushi@okicici"
// console.log(userOne.email);
// console.log(userOne.upiId);

// heap memory ma direct data ma change thay aema copy na bane original ma j effect thay


// heap memory 
// ____________________________________
// |                                  |  
// |    email:"trupti@gmail.com",     |
// |   upiId:"trupti@okicici"         |
// |                                  |
// |                                  |
// |__________________________________|
// ahiya store thay nd kai change ave to direct ama j change thay
