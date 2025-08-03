let students={
    name:"rudra",
    age:24,
    address:{
        city:"jagatsinghpur",
        pincode:-76388
    }
}
console.log(students.address.city)

let person={
    qualification:"bca",
    jobdetails:"software enginner",
    contact:{
        company:-"tata"
    }
}
console.log(person.contact.company)

// camel case

let arr=[1,2,3,4,5]
for(let i in arr){
    console.log(arr[i])
}

// object methods
let person={
    name:"rudra",
    task:function(){
        console.log("person is walking")
    }
}
person.task()

// // array of objects 
let users = [{name:"x",age:20},
    {name:"y",age:21},
    {name:"z",age:22}]
    for(let i of users){
        console.log(i.name+ "  " +i.age)
    }


let arr=["x","y",2]
let obj={...arr}
console.log(obj)0