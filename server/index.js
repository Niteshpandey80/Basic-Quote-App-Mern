const express = require('express');
const cors  = require('cors')
const app  = express() ; 

app.use(cors());
app.use(express.json());

let quotes = [
    {id:1 , text:"Believe in yourself."} , 
    {id:2  , text:"Keep Movin forword"} , 
    {id:3 , text:"Dream big , work hard"} , 
    {id:4 , text:"Stay positive, work hard, make it happen."}
]

app.get('/quotes' , (req,res)=>{
    res.json(quotes) ; 
})


app.listen(3000 ,()=>{
    console.log("Server is the Runing at the port ");
}); 