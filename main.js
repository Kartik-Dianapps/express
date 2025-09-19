const express = require("express");
const app = express();
const birds = require('./routes/birds.js')
const port = 3000;

// Middleware 1
const m1 = (req,res,next)=>{
    console.log("m1");
    next();
}
// Middleware 2
const m2 = (req,res,next)=>{
    console.log("m2");
    next();    
}
const m3 = (req,res,next)=>{
    console.log("m3");
    next();    
}
const requestTime = (req,res,next)=>{
    req.requestTime = Date.now();
    next();
}
// Now every request comes firstly it goes to middleware fns then goes to route handler
// This is called loading of middleware fns and are executed in order in which order they are loaded
app.use(m1);
app.use(m2);
app.use(m3);
app.use(requestTime);

app.get('/',(req,res)=>{
    res.send("This is the Middleware Tutorial...")
})


// app.get('/',(req,res,next)=>{
//     res.send("This is the Middleware Tutorial...")
//     next();
// })

// this middleware fn will not execute as it is after the / root path handler but it can be called using next() inside the handler
// app.use(m3);

app.get('/about',(req,res)=>{
    let responseText = "This is the about section of this page<br>";
    responseText+=`Here we receive a ${req.method} request from client at <b>${req.requestTime}</b> seconds`;
    res.send(responseText);
})

app.use('/birds',birds);

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})