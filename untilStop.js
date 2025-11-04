// 12 Ask user for words until they type “stop”. Count how many times they typed “yes”
// Loop until "stop" is typed. Count "yes".
count=0
let word=prompt("Enter the word: ")
while(word!=="stop"){
    if(word==="yes"){
        count++
        console.log(count)

    }
    word=prompt("Enter the word: ")
    
}
console.log( `the count of yes is : ${count}` )

