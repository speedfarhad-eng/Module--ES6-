// object methods : keys,values,entries,delete,seal,freaze
const user ={
    fullname: "joynal abedin farhad",
    age:25,
    id: 4958
}
const keys= Object.keys(user) 
// object gula akta array akarare pawar jnno
const values= Object.values(user) 
//value gula array te chaile values
// console.log(keys.length,values)
// for(let elem of keys){
//     console.log(elem,user[elem])
// }

//entries er kaj ki?
const entries= Object.entries(user)
console.log(entries)
// output:[
//   [ 'fullname', 'joynal abedin farhad' ],
//   [ 'age', 25 ],
//   [ 'id', 4958 ]
// ]
// loop calaite pari array er upor
for(let elem of entries){
    const [key,value]= elem
    console.log(key,value)
}
// output:fullname joynal abedin farhad
// age 25
// id 4958
//delete krte chaile element k tkon delete method
delete user.id
console.log(user)