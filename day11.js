console.log("start")
setTimeout(()=>{
    console.log("Hello")
},2000)
console.log("end")

setTimeout(function,milliseconds)

console.log("start")
setInterval(()=>{
    console.log("Hello")
},1000)
console.log("end")

setInterval(()=>{
    const now=new Date
})
console.log(new Date())


const now=new Date()
const time =now.toLocaleTimeString();
console.log(time)


const rudra=setInterval(()=>{
    const kk=new Date()
    const time = kk.toLocaleTimeString();
    console.clear()
    console.log("current time- ",time)
},1000)
console.log("time")
setTimeout(()=>{
    clearInterval(rudra)
    console.log("clockstop")
},20000)