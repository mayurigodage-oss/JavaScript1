let arr=[1,2,3,4,5]
let a=arr.map(val=>val*3).filter(val=>val%2==1).reduce((current,next)=>current*next)
console.log(a)
