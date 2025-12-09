function validate1(keyValue)
{
    let str = "0123456789 ABCDEFGHIJKLMNOPQRSTUVWXYZ`~!@#$%^&*()_=-=/\'\"\\|[]{};:.,<>?";
    for(let i=0;i<keyValue.length;i++)
    {
        if(keyValue.includes(str[i]))
        {
            return false;
            break;
        }
    }
}

function validate2(inputValue)
{
    let str = "jJ0123456789`~!@#$%^&*()_=-=/\'\"\\|[]{};:.,<>?";
    for(let i=0;i<inputValue.length;i++)
    {
        if(inputValue.includes(str[i]))
        {
            return false;
            break;
        }
    }
}
function validate3(keyValue)
{
    let str = "0123456789`~!@#$%^&*()_-=/\'\"\\|[]{};:.,<>?";
    for(let i=0;i<str.length;i++)
    {
        if(keyValue.includes(str[i]))
        {
            return false;
            break;
        }
    }
}
function validate4(keyValue)
{
    let str = "123456789";
    let len = keyValue.length;
    for(let i=0;i<len;i++)
    {
        if(!str.slice(0,len).includes(keyValue[i]))
        {
            return false;
            break;
        }
    }

}
function validate5(keyValue)
{
    if(keyValue.length===3 || keyValue.length===4 || keyValue.length===5 || keyValue.length===6 || keyValue.length===7 || keyValue.length===8 || keyValue.length===9)
        return true;
}

  function action()
  {
    modal2.style.opacity = "1";
    modal2.style.display = "flex";
  }
