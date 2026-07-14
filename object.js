let rohit=
{
    T20:{
        totalmatches:125,
    t0talruns:8000

    },
    
    ODI:{
    totalmatches:150,
    totalruns:10000
    },

    text:{
    totalmatches:43,
    totalruns:5000
    }
   
}
for(let key in rohit)
    console.log(key+":")
for(let k in rohit[key])
    console.log(`${k}:${rohit[key][k]}`)


//console.log(`${key}->matches:${rohit[key].totalmatches},totalruns:${rohit[key].totalruns}`)