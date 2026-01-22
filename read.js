
var  file=require('fs')
var  filename="./data/about.txt";
var  filename2="./data/aboutcollege.txt";

var display=function(error,data)
{
    if(error)
    {
        console.log("File not found");
    }
    else
    {
        console.log("Data from file is available");
        console.log(data.toString()); 
    }
      
};

file.readFile(filename,display);
file.readFile(filename2,display);