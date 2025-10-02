const code= {
    username:"hitesh ",
    welcome: function(){
        console.log(`${this.username},welcome to websit  my `);
        
    }
    
}
code.welcome()
code.username="VISHNU"
code.welcome()



// this fucntion is excuted by iifi 
// (function chai (){

//     let username = "mukesh"
//     console.log(this.username);// ye undefined answer dega 
    
// })()

// // this keyword is only use in object not in function
// function chai (){

//     let username = "mukesh"
//     console.log(this.username);
    
// }

// chai()

const chai = function (){
    let username ="ramesh"
    console.log(this.username);
    
}
chai()

// iska mastlab ye hai THIS keyword is only use in object and it shows present contest 