// let name = "farhad"
// let item = 'burger'
// let quantity = 3;
// function orderConfirmation(name, item, quantity) {
//   let message = `
//                 hello, ${name}.
//                your order : ${item}
//                quantity : ${quantity}
//                total item : ${quantity}`
//                return message               
// }
// console.log(orderConfirmation("farhad","burger",3))


function salarySlip(name, salary, bonus) {
    let sellarymessage = `
                      Employee: ${name}
                      basic salary : ${salary}
                      Bonus : ${bonus}
                      total salary : ${salary+ bonus}`
                      return sellarymessage
}
console.log(salarySlip("siam",50000,25000))
console.log(salarySlip("Farhad",10000,5000))