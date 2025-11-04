// 18. Ask user 5 numbers. Count how many are positive
// Use loop + condition + counter.


let count=0
for(i=1;i<6;i++){
    let num=+prompt("Enter a number ")
    if(num>0){
        count++
    }
}
console.log(count)