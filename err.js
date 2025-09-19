const express = require("express");
const app = express();
const fs = require("fs")
const port = 3000;

// Errors that occur in synchronous code inside route handlers and middleware require no extra work. 
// If synchronous code throws an error, then Express will catch and process it. For example:
// app.get("/",(req,res)=>{
//     throw new Error("Something Broke...")
// })

// For errors returned from asynchronous functions invoked by route handlers and middleware, 
// you must pass them to the next() function, where Express will catch and process them. For example:
// app.get('/', (req, res, next) => {
//   fs.readFile('./file-does-not-exist', (err, data) => {
//     if (err) {
//       next(err) // Pass errors to Express.
//     } else {
//       res.send(data)
//     }
//   })
// })

// Starting with Express 5, route handlers and middleware that return a Promise will call next(value) automatically 
// when they reject or throw an error. For example:
// app.get('/user/:id', async (req, res, next) => {
//   const user = await getUserById(req.params.id)
//   res.send(user)
// })
// If getUserById throws an error or rejects, next will be called with either the thrown error or the rejected value. 
// If no rejected value is provided, next will be called with a default Error object provided by the Express router.



// Here next is passed as callback for fs.writeFile,which is called with or without errors.If there is no error then
// second handler is executed otherwise the error is passed to next() fn and then given to express to handle it 
// app.get('/', [
//   function (req, res, next) {
//     fs.writeFile('/inaccessible-path', 'data', next)
//   },
//   function (req, res) {
//     res.send('OK')
//   }
// ])

// app.get('/',(req,res,next)=>{
//   next('route')
// })
// app.get('/',(req,res)=>{
//   res.send("Hi")
// })


// You must catch errors that occur in asynchronous code invoked by route handlers 
// or middleware and pass them to Express for processing. For example:
// app.get('/', (req, res, next) => {
//   setTimeout(() => {
//     try {
//       throw new Error('BROKEN')
//     } catch (err) {
//       next(err)
//     }
//   }, 2000)
// })
// The above example uses a try...catch block to catch errors in the asynchronous code and pass them to Express. 
// If the try...catch block were omitted, Express would not catch the error 
// since it is not part of the synchronous handler code.

// So the solution is :
// Use promises to avoid the overhead of the try...catch block or when using functions that return promises. 
// For example:
// app.get('/', (req, res, next) => {
//   Promise.resolve().then(() => {
//     throw new Error('BROKEN')
//   }).catch((err)=>{
//     next(err) // Errors will be passed to Express.
//   })
// })

app.get('/', [
  function (req, res, next) {
    fs.readFile('./file.txt', 'utf-8', (err, data) => {
      console.log(data);
      res.locals.data = data
      console.log(res.locals);
      next(err) // This will be called when error occur otherwise next handler will be called by next()
    })
  },
  function (req, res) {
    // If any error occur in this sync code then express will handle automatically
    res.locals.data = res.locals.data.split(',')[1]
    console.log(res.locals.data);
    res.send(res.locals.data)
  }
])


app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
})