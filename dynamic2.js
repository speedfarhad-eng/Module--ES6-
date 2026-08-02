function admissionConfirmation(name, university, department, amount) {
         let message = `
         Hello, ${name}
         Your Admission is confirmed.
         University : ${university}
         Department : ${department}
         Paid amount : ${amount}
         Thank You.
         `
         return message;
}
console.log(admissionConfirmation("siam","World University bangladesh","Architecture",50000))