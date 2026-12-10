//objects

//singleton
//object.create//aa rite nu object banave to ae singleton ma hoi

//object literals//normally aa rite j use thy

const sym = Symbol("key1")

const JsUser = {
    name : "Trupti",
    "full name" : "trupti panchal",
    age : 23,
    location : "Vadodara",
    email : "trupti@gmail.com",
    [sym] : "key1",//symbol datatype
    isLoggedIn : false,
    logInDay :["Monday","Saturday"]
}

// console.log(JsUser["age"])
// console.log(JsUser["logInDay"])

JsUser.email = "truptipanchal@gmail.com"//change the email
// console.log(JsUser.email)

// Object.freeze(JsUser)//freeze ==> element object mathi change na thay sake
// JsUser.age = 24
// console.log(JsUser)
// console.log(typeof JsUser.sym)
// console.log(JsUser["full name"])

JsUser.greeting = function(){
    console.log(`hello JS user here, ${this.name}`)//this method is use for the getting the object element
}
console.log(JsUser.greeting)//showing the function but not print the msg
console.log(JsUser.greeting())//showing what you writen 

