// // Value Updation
let student ={
    name:"rudra",
    age:20,
    city:"bhubneswar"
}
console.log(student.age)
student.age=25
console.log(student.age)

// Delete
let students={
    name:"Chandan",
    age:35,
    city:"jharkhand"
}
delete students.name
console.log(students.name)

// for in
for(let i in students){
    console.log(students[i])
}
