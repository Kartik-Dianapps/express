const express = require('express');
const user = require('./routes/user.js')
const path = require("path")
const cookieParser = require("cookie-parser")
const app = express();
const port = 5000;

// Built in Middleware
// Express comes with some built-in middleware functions, meaning you don't need to install them—they're ready to use.

// express.static()
// to serve static files like html file, images etc
app.use('/static',express.static(path.join(__dirname,'public')))

// express.json()
// when someone sends json data with request then that data will be added to req.body
app.use(express.json())

// express.urlencoded()
// when sends data from form then that data will be added to req.body
app.use(express.urlencoded({extended:true}))

// third party middleware
// It reads cookies from incoming requests and puts them into req.cookies.
app.use(cookieParser())

app.get('/api',(req,res)=>{
  console.log(req.body);
  console.log(req.cookies);
  res.send(req.body);
})


// Application Level Middleware
// Bind application-level middleware to an instance of the app object by using the app.use() and app.METHOD() functions, 
// where METHOD is the HTTP method of the request that the middleware function handles (such as GET, PUT, or POST) in lowercase.

// This example shows a middleware function with no mount path. The function is executed every time the app receives a request.

// app.use((req,res,next)=>{
    // console.log("Time:",Date.now()," seconds");
    // next();
// })

// This example shows a middleware function mounted on the /user/:id path. The function is executed for any type of HTTP request on the /user/:id path.

// app.use('/user/:id', (req, res, next) => {
//   console.log('Request Type:', req.method)
//   next()
// })

// OR

// Here is an example of loading a series of middleware functions at a mount point, with a mount path. 
// It illustrates a middleware sub-stack that prints request info for any type of HTTP request to the /user/:id path.

app.use('/user/:id',(req,res,next)=>{
    console.log("Time:",Date.now(),"seconds");
    next();
},
(req,res,next)=>{
    console.log('Request Type:', req.method)
    next();
})

// This example shows a route and its handler function (middleware system). The function handles GET requests to the /user/:id path.

// app.get('/user/:id', (req, res, next) => {
//   res.send(req.params);
// })

// app.get('/user/:id', (req, res, next) => {
//   console.log('ID:', req.params.id)
//   next()
// }, (req, res, next) => {
//   res.send(req.params)
// })

// handler for the /user/:id path, which prints the user ID which will be never called
// app.get('/user/:id', (req, res, next) => {
//   res.send(req.params.id)
// })

// next('route') will work only in middleware functions 
// that were loaded by using the app.METHOD() or router.METHOD() functions.

app.get('/user/:id', (req, res, next) => {
  // if the user ID is 0, skip to the next route
  if (req.params.id === '0') next('route')
  // otherwise pass the control to the next middleware function in this stack
  else next()
}, (req, res, next) => {
  // send a regular response
  res.send('regular')
})

// handler for the /user/:id path, which sends a special response
app.get('/user/:id', (req, res, next) => {
  res.send('special')
})

//         OR

// function logOriginalUrl (req, res, next) {
//   console.log('Request URL:', req.originalUrl)
//   next()
// }

// function logMethod (req, res, next) {
//   console.log('Request Type:', req.method)
//   next()
// }

// const logStuff = [logOriginalUrl, logMethod]
// app.get('/user/:id', logStuff, (req, res, next) => {
//   res.send('User Info')
// })


// Router-Level middleware

app.use("/api",user);

// next('router') skips all the middleware fns inside the router come back to app.js and search for handler for that req
app.use('/admin',user,(req,res)=>{
  res.sendStatus(401)
});

// like this below so req will match this and send the response
// app.get('/admin/user/:id',(req, res) => {
//   console.log("Inside the handler...");
//   res.sendStatus(200);
// })

// Error Handling middleware
// Error-handling middleware always takes four arguments. 
// You must provide four arguments to identify it as an error-handling middleware function. 
// Even if you don’t need to use the next object, you must specify it to maintain the signature. 
// Otherwise it will be treated as normal middleware fn
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})


// Third party middleware
// Middleware made by other developers (not built into Express) 
// that you can use to add extra features to your Express app.

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})