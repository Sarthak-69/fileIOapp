
var file=require('fs');
var Writefilename="./data/empty.txt";
var datatowrite="Hello"

var display=function(err)
{
    if(err)
    {
        console.log("Error occurred")
    }
    else
    {
        console.log("Data written successfully")
    }
}
file.writeFile(Writefilename,datatowrite,display);