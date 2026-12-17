//singleton
// const TinderUser = new Object()//single ton object


// const TinderUser = {}// non singleton object
// TinderUser.id = "123abc"
// TinderUser.name = "trupti"
// TinderUser.LoggedIn = false

// console.log(TinderUser)

const obj1 = {1:"a",2:"b"}
const obj2 = {3:"c",4:"d"}
const obj3 = {5:"e",6:"f"}
// const obj4 = object.assign({}, obj1,obj2)
// const obj4 = {obj1, obj2}
// const obj4 = {...obj1,...obj2,...obj3}
// console.log(obj4)

// const user = [
//     {
//         id:1,
//         email:"trupti@gmai.com"
//     },
//     {
//         id:2,
//         email:"khushi@gmail.com"
//     }
// ]
// // console.log(user[1].email)//array ma object add kariye to aa rite print thy

const TinderUser = {
    email : "trupti@gmail.com",
    fullname:{
        userFullName:{
            firstname : "trupti",
            lastname : "panchal"
        }
    }
}

console.log(Object.keys(TinderUser))
console.log(Object.values(TinderUser))
console.log(Object.entries(TinderUser))
console.log(TinderUser.hasOwnProperty("isLoggedIn"))
console.log(TinderUser.hasOwnProperty("userFullName"))
console.log(TinderUser.hasOwnProperty("email"))

// console.log(TinderUser.fullname.userFullName.firstname)

