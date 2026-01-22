
var file=require('fs')
var writetofile="./data/empty.txt"
var datatobewitten="Written to file empty.txt"
var data="Interest in movies,tv series,music and philosphy"
var display=function(err,data)
{
    if(err)
    {
        console.log("Error occurred");
    }
    else{
        console.log(data);
    }
};

file.appendFile(writetofile,data,display);