const express = require("express");
const router = express.Router();

// Load router-level middleware by using the router.use() and router.METHOD() functions.

router.use((req, res, next) => {
    console.log("Time:", Date.now(), " seconds");
    next();
})

router.use('/user/:id', (req, res, next) => {
    console.log("Request URL:", req.originalUrl);
    next();
},
(req, res, next) => {
    console.log("Request Type:", req.method);
    next();
})

// router.get('/user/:id', (req, res, next) => {
//     if (req.params.id === '0') next('route');
//     else
//         next();
// }, (req, res, next) => {
//     res.send("regular...")
// })

// router.get('/user/:id', (req, res, next) => {
//     console.log(req.params.id)
//     res.send("special...")
// })

// predicate the router with a check and bail out when needed
router.use((req, res, next) => {
  if (!req.headers['x-auth']) return next('router')
  next()
})

router.get('/user/:id', (req, res) => {
  res.send('hello, user!')
})

module.exports = router