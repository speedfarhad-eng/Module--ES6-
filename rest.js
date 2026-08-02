// rest oparate er kaj hocche argument
//koto ta asbe amra janina,tokon amra rest oparetor use kori

function sum(a,b,c,...restNumbers){
    // console.log(restNumbers,"restNumber") 
    // (eivabe test krte pari apply hoise kina console.log diya)
    let sum =0;
    for(let number of restNumbers){
        sum+=number;
    }
      return  a+b+c+sum;
}

console.log(sum(1,20,30,40,60,70,80,90,100,300,200))

