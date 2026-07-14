var ptr="";
//var i,j;
for(i=1;i<=4;i++)
{
    for(j=1;j<=i;j++)
    {
        ptr+=" "
    }
    for(k=4;k>=i;k--)
    {
       ptr+="* " 
    }
    ptr+="\n"
}
console.log(ptr)