// let myDate = new Date();
// console.log(myDate);
// console.log(myDate.getFullYear());
// console.log(myDate.toString());
// console.log(myDate.toLocaleString());
// console.log(myDate.toDateString());

// console.log(typeof(myDate))

// let CreateDate = new Date(2027,3,19,0,0)
// console.log(CreateDate)
// console.log(CreateDate.toDateString())
// console.log(CreateDate.toLocaleDateString())
// console.log(CreateDate.toLocaleString())

// let CreateDate = new Date("04-19-2027")
// console.log(CreateDate.toLocaleString());

// let timeStamp = Date.now()
// console.log(timeStamp)
// console.log(Date.now()/1000)
// console.log(Math.floor(Date.now()/1000))

let newDate = new Date()
console.log(newDate);
console.log(newDate.getDate())
console.log(newDate.getMonth() + 1)
console.log(newDate.getDay())

// `${newDate.getDate()} and the time is ${newDate.getTime()} `

// newDate.toLocaleString("default",{
//     weekday : "long",
//     timeZone : " "
// })