const express = require("express");
const app = express();
const birds = require('./routes/birds.js')
const port = 4000;

// route method
// A route method is derived from one of the HTTP methods, and is attached to an instance of the express class.

app.get('/',(req,res)=>{
    res.send("<h1>Hello world...</h1>")
})

app.post('/',(req,res)=>{
    res.send({name:"Kartik",designation:"SDE"});
})

// If we are passing multiple callbacks inside a route method then always use next as an argument inside the callback 
// next() tells Express:
// "I'm done with this middleware. Now continue with the next one (if there is any)." 

// app.all('/secret', (req, res, next) => {
//   console.log('Accessing the secret section ...')
//   next() // pass control to the next handler
// })
// app.get('/secret',(req,res)=>{
//     res.send("<h1>Hello world...</h1>")
// })

//                OR

app.all('/secret', 
  (req, res, next) => {
    console.log('Middleware 1');
    next(); // go to the next function
  },
  (req, res, next) => {
    console.log('Middleware 2');
    next(); // go to the next function
  },
  (req, res) => {
    res.send('Final response from /secret');
  }
);

// Route Paths - end points at which requests are made and these can be strings,string patterns,regex
// string based route paths
// app.get('/', (req, res) => {
//   res.send('root')
// })

// app.get('/about', (req, res) => {
//   res.send('about')
// })

// app.get('/random.text', (req, res) => {
//   res.send('random.text')
// })

// Route Paths based on string patterns
// The string patterns in Express 5 no longer work.

// Regex matching route path 
// This route path will match anything with an “a” in it.
 
// app.get(/a/, (req, res) => {
//   res.send('/a/')
// })

// This route path will match butterfly and dragonfly, but not butterflyman, dragonflyman, and so on.
// app.get(/.*fly$/, (req, res) => {
//   res.send('/.*fly$/')
// })


// Route Params
// Route parameters are named URL segments that are used to capture the values specified at their position in the URL. 
// The captured values are populated in the req.params object, with the name of the route parameter specified in the path as their respective keys.

/*

Route path: /users/:userId/books/:bookId
Request URL: http://localhost:3000/users/34/books/8989
req.params: { "userId": "34", "bookId": "8989" }

*/
app.get('/users/:userId/books/:bookId', (req, res) => {
  console.log(req.params);
  res.send(req.params);
})

// use case of - and . is special in this 
// Since the hyphen (-) and the dot (.) are interpreted literally, 
// they can be used along with route parameters for useful purposes.

// use case of -
app.get('/flights/:from-:to',(req,res)=>{
    res.send(req.params);
})

/*

Route path: /flights/:from-:to
Request URL: http://localhost:3000/flights/LAX-SFO
req.params: { "from": "LAX", "to": "SFO" }

*/

// use case of .
app.get('/plantae/:genus.:species',(req,res)=>{
  res.send(req.params);
})

/*

Route path: /plantae/:genus.:species
Request URL: http://localhost:3000/plantae/Prunus.persica
req.params: { "genus": "Prunus", "species": "persica" }

*/

// Route handlers
// A route handler is just a function that runs when a specific route is matched.
// But you can also use multiple functions — one after another — to handle a single route.
// These functions work like middleware, and each one must call next() to move to the next handler.

// Case 1 - only one callback fn is passed

// app.get('/example/a',(req,res)=>{
//     res.send("<h1>Hello world...</h1>")
// })

// Case 2 - when multiple callbacks are passed

// a) when multiple callbacks are passed normally 
app.get('/example/b', (req, res, next) => {
  console.log('the response will be sent by the next function ...')
  next()
}, (req, res) => {
  res.send('Hello from B!')
})

// b) when multiple callbacks are passed in an array
const cb0 = function (req, res, next) {
  console.log('CB0')
  next()
}

const cb1 = function (req, res, next) {
  console.log('CB1')
  next()
}

const cb2 = function (req, res) {
  res.send('Hello from C!')
}

// app.get('/example/c', [cb0, cb1, cb2])

// A combination of independent functions and arrays of functions can handle a route.
app.get('/example/d', [cb0, cb1], (req, res, next) => {
  console.log('the response will be sent by the next function ...')
  next()
}, (req, res) => {
  res.send('Hello from D!')
})

// app.route()
// app.route() is a shortcut in Express that lets you handle multiple HTTP methods (like GET, POST, PUT, DELETE) 
// for the same URL path, all in one place.

app.route('/book')
  .get((req, res) => {
    res.send('Get a random book')
  })
  .post((req, res) => {
    res.send('Add a book')
  })
  .put((req, res) => {
    res.send('Update the book')
  })
  .delete((req,res)=>{
    res.send("Deleted the book...")
  })

// Routers
// A router in Express is like a mini Express app just for handling a specific set of routes.
// If you put all of that in one file (like app.js), it becomes messy.
// So, instead of putting everything in one place, you do this:
// Make a router for /birds in birds.js
app.use('/birds',birds);
app.use('/birds/:id',birds);


app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})