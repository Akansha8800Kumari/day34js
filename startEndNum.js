// 16. Print numbers between two user inputs
// Input start and end using prompt() → print all between.

let start=+prompt("Enter the start number")
let end=+prompt("Enter the end number")
if(isNaN(start)||isNaN(end)){
    comsole.log("Please enter the vallied output")
}
else if(start>=end){
    console.log("Startingnumber should be lesser than ending number")
}
else{
    console.log(` number between ${start} and ${end } is : -`)
    for (i=start+1; i<end;i++){
        console.log(i)
    }
}