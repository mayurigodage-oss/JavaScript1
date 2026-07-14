var ptr=""
for(i=1;i<=4;i++)
{
    for(j=4;j>=i;j--)
    {
        if(i==1||i==4||j==4||j==i)
        ptr+="*"
        else
        ptr+=" "
    }
    ptr+="\n"
}
console.log(ptr)