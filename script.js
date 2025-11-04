// 11. ask user age vallied for vote
let age =prompt("Entr your age:")
 if(age===null){
    console.error("you cancelled it")
 }
 else{ 
    if(age.trim===""){
    console.error(" Please enter something...")
    }
    else {
        age=Number(age)
        if (isNaN(age)){
            console.error("Please enter a number")
        }
        else{
            if(age<0) console.error("amanya")
                else if(age>=18) console.log("you can vote")
            else console.log("You can't vote")

        }
    }
}

let count=0
for(i=0;i<16;i++){
    if(i>8){
        count++
        console.log(i)
    }
}
console.log(` total count is ${count}`)


// Level 2 – Slightly Tougher but Logical













