//treditional function
// dunction declare korar aghe access korte prbo

// function sayGreat(name,comment){
//     return `hello ${name},Good morning
//     You Successfully paid ${comment}`;
 
// }

// No perametter
const sayHi=()=> "Hi i Love you"
// amra jodi ajta variable declare krte chai
// eta hocche Arrow function er syntex,eikhane ysntex ta kom likhte hoi
// ak line er kaj hole return likhte hoi na emni return hye jai
// etarketre coonsole.log krte prbo na
const sayGreet=()=>{
  return "something"
}
const sayGreet=()=> `hello ${name},Good morning
    You Successfully paid ${comment}`;  //implicit return akhon e return koraar mathod
 const sumFirstThenMultiflyByThree=(a,b)=>{
       let sum = a+b;
       let multifly = sum*3;
       return multifly;
 }
console.log(sayHi())
 console.log(sumFirstThenMultiflyByThree(5,5))


 //console.log(this) *******6star eta akta interview function


 const student={
    name: 'Siam',
    age :25,
    showName: function(){
        return `hello ${this.name}. Age: ${this.age}`
    }
 }
 console.log(student.showName())





// console.log(sayGreat('Farhad',500))