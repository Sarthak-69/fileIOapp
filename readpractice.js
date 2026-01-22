

var file=require('fs');
var path="./data/about.txt"

var display=function(err,data)
{
    if(err)
    {

        console.log("Error occurred");
    }
    else
    {
        console.log(data.toString());
    }
}

file.readFile(path,display);