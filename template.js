let name= "Farhad"
let price = 500;
let quantity = 11;
 let amount=2500;
let location =`badda, Dhaka`
// let message = `hello, ${name}. your bill is ${price*quantity}.`
// console.log(message)
function admisssionConfirmation(name, amount){   
let message = `Hello, ${name || "student"}, 
              Your payment is sucessful.
              Your paid ammount ${amount}`
              return message
}
console.log(admisssionConfirmation("farhad", 2000))
console.log(admisssionConfirmation("siam", 50000))
console.log(admisssionConfirmation( '',50000))