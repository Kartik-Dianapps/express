const express = require("express");
const cookieParser = require('cookie-parser');
const cookieValidator = require('./Middleware/m3.js')
const app = express();
const port = 4000;

async function validateCookies (req, res, next) {
  await cookieValidator(req.cookies)
  next()
}

// It takes the cookies from the HTTP request and puts them in req.cookies.
app.use(cookieParser())

// If cookie is valid then it calls next(), Otherwise calls the error handler below, whether it is below the route or above
app.use(validateCookies)

// error handler
app.use((err, req, res, next) => {
  res.status(400)
  res.send(err.message)
})

app.get('/',(req,res)=>{
    res.send("Hello World...")
})

// If you pass anything like string,error etc inside the next then express will treat it as an error and controls goes to error handler

/*
Case when inside middleware next() is called and passed an error inside it.

app.use((req, res, next) => {
  next(new Error('Bad cookie'));
});

app.get('/', (req, res) => {
  res.send('Hello world'); // ❌ this will be skipped!
});

app.use((err, req, res, next) => {
  res.status(400).send(err.message); // ✅ this runs
});

*/

app.listen(port,()=>{
    console.log(`Server is listening on port ${port}`);
})