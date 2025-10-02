// function addTwonum(n,n1){
//     return n+n1
// }
// console.log(addTwonum(23,45));

// function login(username ){
//     return `${username} just login`
// }
// console.log(login("suresh"));


// function calculateprize(...num){
//     let ans=0
//     for(i=0;i<num.length;i++){
//         ans+=num[i]
//     }
//     return ans
// }
// console.log(calculateprize(200,230,590,400));



// object in function 
  const user ={
    username:"hitesh",
    age:34,
    project:"js in hndi"
  }

  function handleUser(anyObject){
    return`the name of useer is ${user.username} and the age is ${user.age} and he is working on project ${user.project}`
  }

  console.log(handleUser(user));    
  