let number = [10,20360,40,50,60]

number.push(90,100,300,400)
// console.log(number)

let number2 =[...number,50000,200000]
console.log(number2)

let maxNumber = Math.max(...number)
// console.log(maxNumber)
let minNumber = Math.min(...number);
// console.log(minNumber)


let students ={
    name: "farhad",
    age: 25,
}

let students2 ={...students,gpa:5.00}
console.log(students2)
// output: { name: 'farhad', age: 25, gpa: 5 }

students.somethings ='test'
// console.log(students)
// output: { name: 'farhad', age: 25, somethings: 'test' }