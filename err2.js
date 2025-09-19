const express = require("express");
const app = express();
const fs = require("fs")
const bodyParser = require('body-parser')
const methodOverride = require('method-override')
const port = 3000;

// Writing error handlers

// Define error-handling middleware functions in the same way as other middleware functions, 
// except error-handling functions have four arguments instead of three: (err, req, res, next). 
// For example:

// app.use((err, req, res, next) => {
//   console.error(err.stack)
//   res.status(500).send('Something broke!')
// })


app.use(bodyParser.urlencoded({
    extended: true
}))
app.use(bodyParser.json())
app.use(methodOverride())
app.use((req, res, next) => {
    req.user = {
        hasPaid: false
    }
    next();
})

app.get('/', (req, res, next) => {
    next("Error")
})

app.get('/a_route_behind_paywall',
    (req, res, next) => {
        if (!req.user.hasPaid) {
            // continue handling this request
            next('route')
        } else {
            next()
        }
    }, (req, res, next) => {
        PaidContent.find((err, doc) => {
            if (err) return next(err)
            res.json(doc)
        })
    })

app.get('/a_route_behind_paywall', (req, res, next) => {
    console.log("Inside the a_route_behind_paywall");
    next("Error")
})

// You define error-handling middleware last, after other app.use() and routes calls; for example:
// app.use((err, req, res, next) => {
//   console.error(err.stack)
//   res.status(500).send('Something broke!')
// })

// we can define multiple error handling middleware fns like normal ones
// logs the error
function logErrors(err, req, res, next) {
    console.error(err.stack)
    next(err) // the error is passed to the next error handling middleware fn

    // next(err) // This error will handled by Express inside the errorHandler()
}
// handles ajax requests
function clientErrorHandler(err, req, res, next) {
    if (req.xhr) {
        res.status(500).send({ error: 'Something failed!' })
    } else {
        next(err)
    }
}
// handles all error
function errorHandler(err, req, res, next) {
    res.status(500)
    res.send("all Errors will be catched here...")
}
// Notice that when not calling “next” in an error-handling function, 
// you are responsible for writing (and ending) the response. Otherwise, 
// those requests will “hang” and will not be eligible for garbage collection.


app.use(logErrors)
app.use(clientErrorHandler)
app.use(errorHandler)

app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
})