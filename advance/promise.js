// const promise1= new Promise(function(resolve,reject){
//     //do an sync task
//     setTimeout(function(){

//         console.log("async task is complete");
//         resolve()
        
//     },1000)
// })

// promise1.then(function(){
//     console.log("promise consume");
    
// })

// new Promise(function(resolve,reject){
//     setTimeout(function(){
//         console.log('aysn task 2')
//         resolve()
//     },1000)
// }).then(function(){
//     console.log("this is done ");
    
// })
// const promisethree=new Promise(function(resolve,reject){
//     setTimeout(function(){
//     console.log('this is three')
//     resolve({username:"email",email:"chai@example.com"})
//     },1000)
// })
// promisethree.then(function(user){
//     console.log( user)
// })

// const promisefour=new Promise(function(resolve,reject){
//     setTimeout(function(){
//    let error=false
//    if(!error){
//     resolve({username:"hittesh",password:"12345"
//     })
//    }
//    else(reject('error something went wrong'))
//     },1000)
// })
// promisefour
// .then((user)=>{
//     console.log(user);
//     return user.username
    
// })
// .then((username)=>{
//     console.log(username);
    
// })
// .catch(function(error){
//     console.log(error)
// }).finally(()=>console.log("work done is either resolved or rejected"))

// const promisefive=new Promise(function(resolve,reject){
//       setTimeout(function(){
//    let error=false
//    if(!error){
//     resolve({username:"javascript",password:"12345"
//     })
//    }
//    else(reject('js something went wrong'))
//     },1000)
// })


const promiseMy= new Promise(function(resolve,reject){
    // setTimeout(function(){

    // },1000)
    let error=false;
   if(error===true){ resolve({name:"vishnukant",age:20,email:"vishnu@123"})}
   else( reject("this is not done"))
})
promiseMy.then(function(user){
    console.log(user.age);
    return user.name
}).then((user1)=>{console.log(user1)}
).catch(function(err){
    console.log(err)
})