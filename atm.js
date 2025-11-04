// 19. ATM Simulator – Allow 3 withdrawals
// Start with ₹1000 balance. Ask withdrawal amount 3 times.
// If enough balance → deduct
// Else → print “Insufficient balance”
let bal=7000
for(let i=1;i<=3;i++){
    let amount=+prompt(`Enter withdrawl amount(Attempt: ${i}/3):`)
    if(isNaN(amount)|| amount<=0){
        console.warn("invallid amount, please enter a positive number")
        continue
    }
    if(amount>bal){
        console.log("Insufficient balance!")
    }
    else{
        bal-=amount
        console.log(`you withdraw rs${amount} `)
        console.log(`you remaining balance rs${bal} `)
    }
}
console.log("no withdrawl allowed")