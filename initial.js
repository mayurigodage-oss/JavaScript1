var ptr=""
for(i=1;i<=5;i++)
{
    for(j=1;j<=7;j++)
    {
        if((i==j&&i<=3)||i+j==8&&i<=3||j==1||j==7)
        ptr+="*";
        else
        ptr+=" "
    }
    ptr+="\n";
}
console.log(ptr)