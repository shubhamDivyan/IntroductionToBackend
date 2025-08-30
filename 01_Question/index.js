const check=require("./isPrime")

let arr=[2, 10, 17, 21, 29];

for(let i=0; i<arr.length; i++){
    console.log(check.isprime(arr[i]))
}