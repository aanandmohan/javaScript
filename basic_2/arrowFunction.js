// const chai = ()=>{
//     let username = "vishnu "
//     // console.log(username,
//     // "maine mera chai pe liya hai ");
//     console.log(`${username},welcome to webestie `);
    
    
// }
// chai()

//   addTwo=(num1,num2)=>{
//     return num1+num2
// }

// console.log(addTwo(3,7))


//curly bracket me return likhna padega
// const chai= (num1,num2)=> ( num1+num2)
// console.log(chai(34,23))


// const mul=(num1,num2)=>{ return num1*num2
// }
// console.log(mul(4,6))

//     const mul=(num1,num2)=>({ username: "ramesh"})

// console.log(mul(4,6))




//IIFI FUNCTION

(function chai (name ,time){
    console.log(`${name},${time}is time par`);
    
    console.log("maine chai pee le hai ");
    
})("vishnukant",12);
   // named arrow function 
( chai =()=>{
    console.log("tumko yha kya kam hai ");
    
})();

// AFTER ONE IIFE FUNCTION SEMICOLON ; LAGNA JARURI HAI WRNA AGGE KA CODE NAHI CHALEGA 
//chai()

//UNNMED ARROW FUNCTION
( (name ,num)=>{
    console.log(`${name},tumko ye kam diya tha tum yha kya kr rhe ho ${num}`);
    
    console.log("tumko yha kya kam hai ");
    
})("alok","12pm")