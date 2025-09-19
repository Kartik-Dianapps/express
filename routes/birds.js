const express = require('express');
const config = require('../Middleware/m2.js')
const router = express.Router({mergeParams:true})

// middleware that is specific to this router
const timeLog = (req, res, next) => {
  console.log('Time: ', Date.now());
  next();
}

router.use(timeLog)
router.use(config({enabled:true}))

// define the home page route
router.get('/', (req, res) => {
  res.send('Birds home page')
})

// define the about route
router.get('/about', (req, res) => {
  res.send('About birds')
})

router.get("/bird",(req,res)=>{
    res.send(req.params);
})

module.exports = router
