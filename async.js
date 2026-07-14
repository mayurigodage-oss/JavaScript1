// const { log } = require("async")

// function order(food){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{reject("pizza not deliver due to heavy rain........")},4000)
//     })
// }

// order("pizza").then((res)=>{

// }).catch((err)=>{
// console.log(err)
// })
// console.log("watch a TV..........")


function order(cloth){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{resolve("your dress is ordered........")},4000)
    })
}

order("kurti").then((res)=>{
console.log(res)
}).catch(()=>{

})
console.log("read a book.........")