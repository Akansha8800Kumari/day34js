
// 15. Keep asking number until user enters an even number
// Use while loop. Stop only if input is even.

let num= +prompt("Enter the number:-")
while(num%2!==0){
    num= +prompt("Enter the number:-")
    if(num%2===0){
        console.log(` you enter the even number:${num} `)
        break
    }
}

// optimize code 
// let num
// do{
//     num=+prompt("Enter the number :- ")
// }while( isNaN(num)|| num%2!==0)
// console.log(`you tyesd even number is ${num}`)


// let num
// while(true){
//     let num=prompt("Enter the number: -")
//     if(num===null){

//         console.error("You cancelled the input")
//         break
//     }
//     if(num.trim()===""){
//         console.warn("Enter the number please")
//         continue
//     }

//     if(isNaN(num)){
//         console.error("please enter the number")
//         continue
//     }
//     if(num%2===0){
//         console.log(`You enter a even number is: ${num}` )
//         break
//     }
// }


//