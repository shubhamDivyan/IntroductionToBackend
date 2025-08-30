const fact=require("./factorial");

let arr=[5, 7, 10];

for(let i=0;i<arr.length; i++){
    console.log(`factorial of  ${arr[i]} is:`,fact.factorial(arr[i]))
}