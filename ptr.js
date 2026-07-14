var ptr=""
for(i=1;i<=4;i++)
{
    for(j=1;j<=4;j++)
    {
        if(i==1||i==4||j==1||j==4)
            ptr+="*"
        else
            ptr+=" "
    }
      ptr+="\n"
    }  
console.log(ptr)

