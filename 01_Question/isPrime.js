function isprime(num){
    let prime=true;
    if(num<=1){
        prime = false;
    }else{
        for(let i=2; i<num; i++){
            if(num%i===0){
                prime = false;
                break;
            }
        }
    }
    return prime?`${num} is prime number`:`${num} is not prime number`
}

module.exports={isprime}