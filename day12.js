//     creation of promise
let pr=new Promise((resolve,reject)=>{
     let success=false
if(!success){     
    resolve("hello")
}else{
    reject("hi")
}
})
//     ouput of promise
pr.then((rudra)=>{
    console.log(rudra)
}).catch((akshat)=>{
    console.log(akshat)
})

async function fetchData(){
    try{
        let res=await fetch("")
        let data=await res.json();
    }
}