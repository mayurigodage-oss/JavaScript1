var ptr=""
for(i=1;i<=6;i++)
{
    for(j=5;j>=i;j--)
    {
        ptr+=" "
    }
    for(k=1;k<=i;k++)
    {
       ptr+="*" 
    }
    ptr+="\n"
}
