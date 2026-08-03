//nested Object,optional chainiing &object looping
const user ={
    name :"farhad",
    age: 25,
    "my adress": "Dhaka",
    something:[10,20,30,40,50],
    company:{
          name: "future developer Farhad",
          licenceNo: 4958,
          adress:{
            location:"mirpur DHos",
            street: "something",
            road: "9no"
          }
    }
}
// access property: dot notation & bracket notation
// dot notaion aigula
console.log(user.name,user.something,user.company.licenceNo) 

const user2={
    name :"farhad",
    age: 25,
    "my adress": "Dhaka",
    something:[10,20,30,40,50],
    company:{
          name: "future developer Farhad",
          licenceNo: 4958,
          adress:{
            location:"mirpur DHos",
            street: "something",
            road: "9no"
          }
    }
}


// bracket notaion  (  "my adress": "Dhaka",)amon thakle amdr dot notaion diyaccess kora jai na
const key ="company";
// console.log(user[key])
// console.log(user["my adress"]) // tokon bracket bitor kora lagbe

// optional chaining
console.log(user2?.name,user2?.something,user2?.company.licenceNo)  // dot notation
//object loop e for loop calaite chai taile (for in) loop calaite hbe
for(let key in user){
    console.log(key, user[key]) // bracket notation
}