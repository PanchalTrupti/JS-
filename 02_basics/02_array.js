const girls = ["Trupti", "Ravina", "Rutika", "Vinisha"]
const boys = ["Rutvik", "Sarathi", "Sumeet", "Neel"]
const fruits = ["Mango", "Banana", "Apple", "Cherry"]
// girls.push(boys)
// console.log(girls)

// console.log(girls[4][1])

// const student = girls.concat(boys)//it is use for the concat the array but it is only concat 2 array
// console.log(student);

// const student = Array(...boys,...girls,...fruits)
// console.log(student)

// const newArray = [1,2,3,[4,5,6],1,2,3,[4,5,[6,7]]]
// console.log(newArray)
// console.log(newArray.flat(Infinity))// ketli depth ma aapde flat karavu che ae aano use thy che
//flat ==> array ni andar array hoi ae rite badha array hoi nd aene ek j array ma convert karvu hoi to aano use thy


// console.log(Array.isArray("trupti"))//array che k nahi ae puche (to return false aavse)
// console.log(Array.from("trupti"))//convert into array ["t","r","u","p","t","i"]

// //interesting for interview
// console.log(Array.from({name : "trupti"}))//directly object ne convert na kare array ma

let score1 = 100
let score2 = 200
let score3 = 300
console.log(Array.of(score1,score2,score3))
//of ==> convert into the element into array

