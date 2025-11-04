// 11. Allow only 3 attempts to enter correct password
// If user gets it right early, stop. If not → “Account locked”
let attempt=0
let password="Akansha"
let pass=prompt("Enter your password")
while(pass!==password){
    attempt++
    if(attempt>=3){
        console.error("Account Locked")
        break
    }
    pass=prompt("Enter your password")
}
if(pass===password){
    console.log("Matched")
    console.log("Account Open")
}