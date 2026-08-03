//seal method hocche seal kore diche noton kono kichu dukaite parbe na,
//kintu bitore thaka element change krte dibe
const bankAccount={
    accountNumber:"4958",
    balance:50000000
}
Object.seal(bankAccount)
// Add and delete not allowed but eidt is allowed
// delete bankAccount.balance delete krte dibe na
// bankAccount.nomineName ="farhad"  noton kore add krte dibe na

// console.log(bankAccount)

//  freeze 
//add ,edit and delete not allowed
const birthCertificate={
    name:"joynal",
    birthdate: "15-08-2000",
    cerNumber:"558587454"
}
Object.freeze(birthCertificate)
delete birthCertificate.name
birthCertificate.cerNumber="123"
birthCertificate.new="test"

console.log(birthCertificate)
//output { name: 'joynal', birthdate: '15-08-2000', cerNumber: '558587454' }
// kichui change kora jabe na frezze krle