const fs=require("fs");

function readFileData(){
    fs.readFile("data.txt","utf-8",(err,result)=>{
    if(err){
        console.log(err);
    }else{
        console.log("Read File:",result)
    }
})
}

function appendFileData(){
    fs.appendFile("./data.txt","\n This is Appended data",(err)=>{
        if(err){
            console.log(err)
        }else{
            console.log("File is added");
        }
    })


}


module.exports={readFileData,appendFileData}