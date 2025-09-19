const express = require("express");
const app = express();
const blog = express()
const path = require("path")
const blogAdmin = express()

const port = 3000;

app.set('view engine', 'pug')
app.use(express.json())
app.use(express.urlencoded())

// disable(name)
app.disable('trust proxy')
// console.log(app.get('trust proxy'2))

// disabled(name)
// console.log(app.disabled('trust proxy'))

// app.enable('trust proxy')
// console.log(app.disabled('trust proxy'))


// enable(name)
// app.enable('trust proxy')
// console.log(app.get('trust proxy'))

// enabled(name)
// console.log(app.enabled('trust proxy'))

// get(name)
// console.log(app.get('trust proxy'));
// console.log(app.get('title'));// undefined as it is not property of app so we have tio set it manually

// app.set('title', 'My Site')
// console.log(app.get('title'));
// => "My Site"

// app.path()
app.use('/blog', blog)
blog.use('/admin', blogAdmin)

// console.log(app.path()) // ''
// console.log(blog.path()) // '/blog'
// console.log(blogAdmin.path()) // '/blog/admin'

app.get('/', (req, res) => {
  // req.body
  // console.log(req.body)
  // req.host
  // console.log(req.host)
  // req.hostname
  // console.log(req.hostname)
  // req.ip
  // console.log(req.ip);
  // req.ips
  // console.log(req.ips);

  // res properties

  // res.app
  // console.log(res.app);

  // res.headersSent
  // console.log(res.headersSent)

  // res methods
  // res.end() method
  // res.end();

  // res.json()
  // res.json(null)
  // res.json("Kartik")
  // res.json({ user: 'tobi' })
  // res.status(500).json({ error: 'message' })
  // res.json([1,3,4]);
  // res.json(true)

  // res,redirect()
  // Redirect to other website:
  // res.redirect('http://google.com')

  // Redirect to another page in your app:
  // res.redirect("/email-preview")

  // Permanent Redirect
  // res.redirect(301, 'http://example.com')

  res.redirect('..')
  // res.send("Hello...");

  console.log(res.headersSent)

})

app.get('/email-preview', (req, res) => {
  app.render('index', { name: 'Kartik' }, (err, html) => {
    if (err) {
      return res.status(500).send('Error rendering view')
    }

    // We now have the HTML as a string — let's send it
    res.send(`<p>This is a preview of the email:</p>${html}`)
  })
})

// res.sendFile() example
app.get('/api/:name', (req, res) => {
  console.log(req.params)
  console.log(req.params.name);
  res.send('Hi Kartik How are you?...')
})

app.get('/search', (req, res) => {
  res.redirect("email-preview")
  console.log(req.query);
  // res.send("Hi");
})

app.get('/file/:name', (req, res, next) => {
  const options = {
    root: path.join(__dirname, 'public'),
    dotfiles: 'deny',
    headers: {
      'x-timestamp': Date.now(),
      'x-sent': true
    }
  }

  const fileName = req.params.name
  res.sendFile(fileName, options, (err) => {
    if (err) {
      next(err)
    } else {
      console.log('Sent:', fileName)
    }
  })
})


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
})