const  myNum= [12,1,2,4,3,5,6,7,8,9,10]

// const newNum = myNum.map( (num)=>num+10)
// console.log(newNum);

// isme bhi same aagar curly bracket use krte h toh scope ban jata h or hamko return lihna padta hai 
// const newNum = myNum.map( (num)=>{ return num+10})
// console.log(newNum);




/// **********8 chainning of map and filter
const newNum= myNum
                    .map((num)=> num*10)
                    .map((num)=>num+1)
                    .filter((num)=> num>40)
console.log(newNum);
