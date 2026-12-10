// array

const arr = [0,1,2,3,4,5]
// console.log(arr)
// console.log(arr[5])

// const newArr = new Array(1,2,3,4,5,6)
// console.log(newArr)
// arr.push(6)//inculde the element in the last
// arr.push(7)
// arr.pop()// exculde the element in the last

// arr.unshift(7)// inculde the element in first 
// //aena lidhe badha elemet aeni index chhodvi pade etle time vadhare jay to jyare bv need hoi to j aano use thy

// arr.shift()// exculde the element in the first


// console.log(arr.includes(9))//return in the boolean value only (true/false)
// console.log(arr.indexOf(9))// it returns the index of element // but if index are not there it returns the (-1)
// console.log(arr.indexOf(4))

// const newArr = arr.join()//join method convert in the string
// console.log(arr)// its a array
// console.log(newArr)//it is denoted by the string
// console.log(typeof newArr)

//slice,splice

const myArr = [0,1,2,3,4,5]
console.log("A ",myArr)
console.log(myArr.slice(1,3))//given to the index of 1 to 3 ending is exculde 
console.log("B ",myArr)
console.log(myArr.splice(1,3))//given the part of the index 1 to 3
console.log("C ",myArr)//array mathi aetla element j aapi de che means ae part j alag kari de che ama

