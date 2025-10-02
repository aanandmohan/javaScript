const ram= {
age:12,
email:"ram@gmail.com",
location:"indore",
"full name":"vishnukant choudhary",
isloggin: true
}
// ram.age=12
// ram.email="ram@gmail.com"

// console.log(ram.email);
// console.log(ram.isloggin);
// console.log(ram["full name"])


//$$$$$$$$$$

// console.log(Object.keys(ram));
// console.log(Object.values(ram));
// console.log(ram.hasOwnProperty('location'));


// for adding two object into a single object we usse this operation #############################################

const obj1={1:"a",work:"not doing here"}
const obj2={dere:"a",age:"not doing here"}

const obj4=Object.assign(obj1,obj2)
const obj3={...obj1,...obj2}
console.log(obj3);
console.log(obj4);


 

