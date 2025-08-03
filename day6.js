let students={
    name:"chandan",
    age:16,
    course:"biology"
}
console.log(students.name)
console.log(students.age)
console.log(students.course)

let student= new Object();
student.name="akshat"
student.age=16
student.course="biology"

// nested object

let student={
    name:"chandan",
    address:{
        city:"dubai",
        pincode:894573
    },
    // ispass: false,
    person:{
        name:"rudra",
        age:21
    },
}
console.log(student.address.city)
console.log(student.person.age)
