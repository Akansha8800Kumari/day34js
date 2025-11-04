
// 14. Sum of all odd numbers from 1 to 30
// Add only odd numbers. Print final sum.

sum=0
for ( i=1 ; i<37; i++){
    if ( i % 2 !== 0){
        sum=sum+i
    }
}
console.log(sum)


// optimize version
// sum=0
// for ( i=1; i<38; i +=2){
//     sum+=i
// }
// console.log(sum)