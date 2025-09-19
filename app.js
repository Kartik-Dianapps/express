const express = require("express");
const path = require("path")
const app = express();
const port = 3000;

// app.get("/",(req,res)=>{
//     res.send("Hello World...");
// })

// app.listen(port,()=>{
//     console.log(`Example app is listening on port:${port}`);
// })

// Routing refers to determining how an application responds to a client request to a particular endpoint, 
// which is a URI (or path) and a specific HTTP request method (GET, POST, and so on).
// Each route can have one or more handler functions, which are executed when the route is matched.

// Route definition takes the following structure:
// app.METHOD(PATH, HANDLER)

/*

Where:
app is an instance of express.
METHOD is an HTTP request method, in lowercase.
PATH is a path on the server.
HANDLER is the function executed when the route is matched.

*/
app.get('/',(req,res)=>{
    console.log("Inside Get");
    res.send({name:"Kartik",age:21});
})

// How to serve static files using this syntax:
// express.static(root, [options])
// root means give the directory from which server will serve static files and options are optional

// app.use(express.static('public'))

// To use multiple static assets directories, call the express.static middleware function multiple times:
app.use(express.static('./files'))
// Express looks up the files in the order in which you set the static directories with the express.static middleware function.

// To create a virtual path prefix (where the path does not actually exist in the file system) for files 
// that are served by the express.static function, specify a mount path for the static directory, as shown below:
app.use('/static', express.static('public'))
// Now, you can load the files that are in the public directory from the /static path prefix.
// like this http://localhost:3000/static/images/kitten.jpg

// However, the path that you provide to the express.static function is relative to the directory from where you launch your node process. 
// If you run the express app from another directory, it’s safer to use the absolute path of the directory that you want to serve:

// use this syntax at that time
// app.use('/static', express.static(path.join(__dirname, 'public')))

// app.get('/',(req,res)=>{
//     console.log("Inside Get");
//     res.send({name:"Kartik",age:21});
// })

app.post('/',(req,res)=>{
    res.send("This is Post Request...")
})

app.put('/user',(req,res)=>{
    res.send("This is Update Request...")
})

app.delete('/user',(req,res)=>{
    res.send("This is delete Request...")
})

// This is the way to send a static file to client by giving the absolute path only
app.get('/index',(req,res)=>{
    console.log("This is index request");
    res.sendFile(path.join(__dirname,'files/1.html'));
})

app.listen(port,()=>{
console.log(`Server is running on port ${port}`);
})