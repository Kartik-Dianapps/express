const express = require("express");
const app = express();
const birds = require('./routes/birds.js')
const port = 3000;

const admin = express();

app.set('view engine','pug');

app.use('/bird',birds)

// app.locals
app.locals.email = "abc@gmail.com"

// How to use app.locals.email inside the middleware
// app.use((req,res,next)=>{
//     console.log(req.app.locals.email);
//     next();
// })

// mount event
// The mount event is fired on a sub-app, when it is mounted on a parent app. The parent app is passed to the callback function.

admin.on('mount',(parent)=>{
    console.log("Admin mounted...");
    console.log(parent);
})

app.get('/',(req,res)=>{
    res.render("index",{title:"This is the Pug Template Engine Demo...",content:"Hi My name is Kartik..."});
})

app.use('/admin',admin) // when this is written then the mount event triggers
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})