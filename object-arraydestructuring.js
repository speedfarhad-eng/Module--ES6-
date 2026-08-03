// react e  and nest.js frame work e jkn jaben 
// tokon destructuring sara colbei na,subsmy use kora hbe
//kono akta object & array theke value gula ber kore
// niya asha hocche destruturing



// object destructuring 
const student ={
    name:"farhad",
    roll: 20,
    age: 25,
    marks :{
        physics   :55,
        math: 44
    }
}
const {age,name:fullname, marks:{physics}}= student
console.log(age,fullname,physics) // (.) dot notation dia amra aivabe
                                    //  object er sub kichu k dekhte pari
const student ={
    name:"farhad",
    roll: 20,
    age: 25,
    marks :{
        physics   :55,
        math: 44
    }
}
const {age,name:fullname, marks:{physics}}= student
// property num gula k destructuring korchi
// jeta iccha update chaite pari,jkn jeta
//uporer jerokom krchi


// eikhane ami element gula sub akta akta dekhte pari
const number =[10,20,30,50]
console.log(number[0])

//destruturing for array
const players=[10,30,70,80,69]
const[apa,vhai, , ,fifty]=players   // left side [apa,vhai, , ,fifty]
                                     // right side variable (players) k nilam
                // eivabe chaile variable e value gula pete pari         

console.log(apa,vhai,fifty)