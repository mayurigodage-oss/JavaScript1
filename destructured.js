let arr=[10,[20,30],[50,60,[70,80]]];
let [a,[b,c],[d,e,[f,g]]]=arr;
console.log(a)
console.log(b)
console.log(c)
console.log(d)
console.log(e)
console.log(f)
console.log(g)


let obj={
    key1:"val1",
    key2:{
        key3:"val3",
        key4:"val4"
    }
}

let {key1:a,key2:
    {
    key3:c,key4:d
    }
}=obj;
console.log(d);
