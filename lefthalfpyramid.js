var ptr=""
for(i=1;i<=6;i++)
{
    for(j=5;j>=i;j--)
    {
        ptr+=" "
    }
        for(k=1;k<=i;k++)
        {
            if(i==1||i==6||k==1||k==i)
                ptr+="*"
            else
                ptr+=" "
        }
    ptr+="\n"
}
console.log(ptr)


