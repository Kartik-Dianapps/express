
# Middleware
It is a fn which is executed before the any request handler fn which also has req,res object and has ability to 
change the req object, ability to send response to client 

                                    OR

Middleware functions are functions that have access to the request object (req), the response object (res), 
and the next function in the application’s request-response cycle. The next function is a function in the 
Express router which, when invoked, executes the middleware succeeding the current middleware.

Middleware functions can perform the following tasks:
Execute any code.
Make changes to the request and the response objects.
End the request-response cycle.
Call the next middleware in the stack.

If the current middleware function does not end the request-response cycle, 
it must call next() to pass control to the next middleware function. Otherwise, the request will be left hanging.

To load the middleware function, call app.use(), specifying the middleware function. 
For example, the following code loads the myLogger middleware function before the route to the root path (/).

const express = require('express')
const app = express()

const myLogger = function (req, res, next) {
  console.log('LOGGED')
  next()
}

app.use(myLogger)

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(3000)

Every time the app receives a request, it prints the message “LOGGED” to the terminal.
The order of middleware loading is important: middleware functions that are loaded first are also executed first.
If myLogger is loaded after the route to the root path, the request never reaches it and the app doesn’t print “LOGGED”, because the route handler of the root path terminates the request-response cycle.
The middleware function myLogger simply prints a message, then passes on the request to the next middleware function in the stack by calling the next() function.


# Error Handling

Error Handling refers to how Express catches and processes errors that occur both synchronously and asynchronously. 
Express comes with a default error handler so you don’t need to write your own to get started.


Catching errors
It’s important to ensure that Express catches all errors that occur while running route handlers and middleware.

Errors that occur in synchronous code inside route handlers and middleware require no extra work. 
If synchronous code throws an error, then Express will catch and process it. For example:

Starting with Express 5, route handlers and middleware that return a Promise will call next(value) automatically 
when they reject or throw an error. For example:

app.get('/user/:id', async (req, res, next) => {
  const user = await getUserById(req.params.id)
  res.send(user)
})
If getUserById throws an error or rejects, next will be called with either the thrown error or the rejected value. 
If no rejected value is provided, next will be called with a default Error object provided by the Express router.

Synchronous error - throw new Error("Something broke")
Asynchronous error - errors thrown inside the async operations

# default error handler
Express has a built-in function to handle errors when something goes wrong in your app.
This function runs automatically if you don’t write your own error handler.

What happens when an error occurs?

You call next(err) in your code to signal an error.
If you don’t have a custom error handler, Express uses its default error handler.

That handler:
Sends a proper HTTP status code (like 500).
Adds a message to the response:
In development, it shows the error stack trace (useful for debugging).
In production, it hides details and just shows a simple message.

Example:
app.get('/', (req, res, next) => {
  next(new Error('Something went wrong!'))
})

If you don’t handle the error yourself, Express will show this error using its built-in logic.

# How to write custom error handler
app.use((err, req, res, next) => {
  res.status(500).send('Something broke!')
})
and this will be defined after all routes and middleware fns

If you call next() with an error after you have started writing the response (for example, if you encounter an error while streaming the response to the client), the Express default error handler closes the connection and fails the request.

So when you add a custom error handler, you must delegate to the default Express error handler, when the headers have already been sent to the client:

function errorHandler (err, req, res, next) {
  if (res.headersSent) {
    return next(err)
  }
  res.status(500)
  res.render('error', { error: err })
}
Note that the default error handler can get triggered if you call next() with an error in your code more than once, even if custom error handling middleware is in place.

# Template Engine
A template engine helps you create dynamic HTML pages easily.
Instead of writing full HTML yourself with all data hardcoded, you create a template — a file with placeholders (like {{title}}, or = title), and Express will fill in the real data and turn it into a complete HTML file.

Why use it?

It saves time and code, especially when:
You want to show dynamic content like usernames, messages, or data from a database.
You want to reuse the same layout with different data (like showing different blog posts with the same page structure).

How to use a template engine in Express:

Choose a template engine (like Pug, EJS, or Handlebars).
Example: We'll use Pug here.

1. Install it with npm:
- > npm install pug --save

2. Set up the engine in your app:
- > app.set('views', './views') // folder where your template files will be stored
- >app.set('view engine', 'pug') // tell Express to use the pug engine

3. Create a Template File inside the views folder
Example: views/index.pug

html
  head
    title= title
  body
    h1= message

4. Create a route to render it:

app.get('/', (req, res) => {
  res.render('index', { title: 'Hey', message: 'Hello there!' })
})

5. Now when you visit /, Express:

Loads the index.pug file,
Replaces title and message with "Hey" and "Hello there!",
Sends the final HTML to the browser.


# Debugging 
To see all the internal logs used in Express, set the DEBUG environment variable to express:* when launching your app.
- > DEBUG=express:* node index.js

Running this command on the default app generated by the express generator prints the following output:
- > DEBUG=express:* node ./bin/www

When a request is then made to the app, you will see the logs specified in the Express code:



# methods of express,req,res

1. express
Creates an Express application. The express() function is a top-level function exported by the express module.

express.json() 
It’s a built-in middleware in Express that helps your app read JSON data sent in the body of HTTP requests.
express.json() put it into req.body and we can access that data using req.body

When do you need it?
Whenever a client sends data as JSON (usually in POST or PUT requests), you need express.json() to understand and extract that data in your Express app.

Example:
const express = require('express');
const app = express();

app.use(express.json()); // Use the middleware

app.post('/user', (req, res) => {
  console.log(req.body); // { name: "Kartik" }
  res.send('User received');
});

What happens under the hood?

It checks if the Content-Type is application/json.
If yes, it parses the request body into a JS object.
You can then access it via req.body.

options:
inflate
limit,
reviver,
verify,
strict,
type

2. express.raw()
express.raw() is a built-in Express middleware that reads the incoming request body as a raw binary Buffer, without parsing it.

It does:
Checks if the request's Content-Type matches the type you specify (default: 'application/octet-stream').

If it matches, it:
Reads the body as-is (no changes, no parsing).
Stores it in req.body as a Buffer (raw binary data).
If it doesn't match, it skips processing and leaves req.body as undefined.
Example:
app.use(express.raw({ type: 'application/json' }));

app.post('/data', (req, res) => {
  const rawBody = req.body; // This is a Buffer
  const str = rawBody.toString('utf8'); // Convert to string
  const data = JSON.parse(str); // Now you can parse it

  console.log(data); // { name: "Kartik" }
  res.send('OK');
});

options:
inflate
limit,
verify,
type

3. express.Router()
const router = express.Router([options])

options:
caseSensitive -	If true, /Foo and /foo are treated differently and disabled by default
mergeParams	- If true, child routers inherit route parameters from the parent
strict - If true, /foo and /foo/ are treated as different routes and disabled by default

4. express.static()
express.static() is used to serve static files like HTML, CSS, JS, images, PDFs, etc.

Example of options:

const options = {
  dotfiles: 'ignore',
  etag: false,
  extensions: ['html', 'htm'],
  index: false,
  maxAge: '1d',
  redirect: false,
  setHeaders(res, path, stat) {
    res.set('x-timestamp', Date.now());
  }
};

app.use(express.static('public', options));

dotfiles
Possible values for this option are:

“allow” - No special treatment for dotfiles.
“deny” - Deny a request for a dotfile, respond with 403, then call next().
“ignore” - Act as if the dotfile does not exist, respond with 404, then call next().

fallthrough
When this option is true, client errors such as a bad request or a request to a non-existent file will cause this middleware to simply call next() to invoke the next middleware in the stack. When false, these errors (even 404s), will invoke next(err).

5. express.text()
It is a built in middleware.

What it does:
It parses the incoming plain text(like plain text from a form or a custom format) and puts it as a string in req.body.

When to use it:
Use it when the client sends plain text (not JSON, not form data).

Example:
Client sends:
POST /text
Content-Type: text/plain

Hello, this is plain text!

server.js
const express = require('express');
const app = express();

app.use(express.text());

app.post('/text', (req, res) => {
  console.log(req.body); // Output: 'Hello, this is plain text!'
  res.send('Text received');
});

6. express.urlencoded()
What it does:
It parses data sent from HTML forms with application/x-www-form-urlencoded encoding (like login forms). It turns the form data into a JavaScript object and puts it in req.body.

When to use it:
Use it when the client is submitting a form (like a login or contact form).

Example:
Client sends:

POST /form
Content-Type: application/x-www-form-urlencoded

name=John&age=30

const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: false }));

app.post('/form', (req, res) => {
  console.log(req.body); // Output: { name: 'John', age: '30' }
  res.send('Form data received');
});

# application
The app object conventionally denotes the Express application. Create it by calling the top-level express() function exported by the Express module:

const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.send('hello world')
})

app.listen(3000)

The app object has methods for
Routing HTTP requests; see for example, app.METHOD and app.param.
Configuring middleware; see app.route.
Rendering HTML views; see app.render.
Registering a template engine; see app.engine.

# properties

1. app.locals

What it is: A special object in Express where you can store data that is available throughout the app — especially in template files rendered using res.render().

Use case: Set data like site name, email, or utility functions that you want to access in all your views (templates).

Example:
app.locals.title = 'My App';
app.locals.email = 'me@myapp.com';

In Templates:
Title: #{title}
Email: #{email}


It’s global to the app — once you set it, it's available everywhere in all templates.
Be careful: don’t set user data in app.locals, since it stays around forever and can lead to security issues like XSS.

How to use app.locals.email inside the middleware
app.use((req,res,next)=>{
    console.log(req.app.locals.email);
    next();
})

2. app.mountpath

What is app.mountpath?
It's a property that tells you where (on which path) a sub-application was mounted inside a main Express app.

First, what is a sub-app?
A sub-app is just another Express app inside your main app.

You can use it to organize different parts of your app (like /admin, /api, etc.).

Example:
const express = require('express');
const app = express();        // Main app
const admin = express();      // Sub-app

admin.get('/', (req, res) => {
  console.log(admin.mountpath);  // 👉 will show: /admin
  res.send('Welcome to Admin');
});

app.use('/admin', admin);    // Mount 'admin' app at /admin
When you go to http://localhost:3000/admin, the request is handled by the sub-app.
Inside that sub-app, admin.mountpath gives the path it was mounted on: /admin.

const admin = express()

admin.get('/', (req, res) => {
  console.log(admin.mountpath) // [ '/adm{*splat}n', '/manager' ]
  res.send('Admin Homepage')
})

const secret = express()
secret.get('/', (req, res) => {
  console.log(secret.mountpath) // /secr{*splat}t
  res.send('Admin Secret')
})

admin.use('/secr{*splat}t', secret) // load the 'secret' router on '/secr{*splat}t', on the 'admin' sub app
app.use(['/adm{*splat}n', '/manager'], admin) // load the 'admin' router on '/adm{*splat}n' and '/manager', on the parent app

3. app.router

What is app.router?
app.router is an internal router that Express uses to handle your app's routes (like app.get(), app.post(), etc.).

Think of it as a built-in mini Express app that actually organizes your routes behind the scenes.

Is app.router used today?

No. It’s outdated.
In modern Express (v4 and above), you don’t use app.router directly anymore.
Instead, you define routes like this:

app.get('/', (req, res) => {
  res.send('Hello');
});

The router is created automatically by Express in the background. That’s what “created lazily” means — it’s only made when needed.

Then why is it mentioned?

In older versions of Express (before v4), you might have had to use app.router directly.
Now, Express handles routing internally using Router() under the hood.

modern syntax:
const express = require('express');
const app = express();
const router = express.Router();  // create your own router

router.get('/', (req, res) => {
  res.send('Hello from router');
});

app.use('/', router);  // plug it into the main app


# mount event
The mount event is fired on a sub-app, when it is mounted on a parent app. The parent app is passed to the callback function.

Example:
const admin = express()

admin.on('mount', (parent) => {
  console.log('Admin Mounted')
  console.log(parent) // refers to the parent app
})

admin.get('/', (req, res) => {
  res.send('Admin Homepage')
})

app.use('/admin', admin)

# app.disable(name)
Sets the Boolean setting name to false, where name is one of the properties from the app settings table. Calling app.set('foo', false) for a Boolean property is the same as calling app.disable('foo').

For example:
app.disable('trust proxy')
app.get('trust proxy')
// => false

# app.disabled(name)
Returns true if the Boolean setting name is disabled (false), where name is one of the properties from the app settings table.

app.disabled('trust proxy')
// => true

app.enable('trust proxy')
app.disabled('trust proxy')
// => false

# app.get(name)
Returns the value of name app setting, where name is one of the strings in the app settings table. For example:
app.get('title')
// => undefined

app.set('title', 'My Site')
app.get('title')
// => "My Site"

# app.listen()

What is app.listen()?
app.listen() is used to start your Express server and make it ready to accept requests.

UNIX socket mode
Instead of listening on a port, it listens on a file path (UNIX socket). This is useful on Linux systems when integrating with some web servers or load balancers.

const express = require('express')
const app = express()
app.listen('/tmp/sock')

# app.listen([port[, host[, backlog]]][, callback])

If port is omitted or is 0, the operating system will assign an arbitrary unused port, which is useful for cases like automated tasks (tests, etc.).

Behind the scenes:
app.listen() is a shortcut for Node’s built-in http.createServer(app).listen(...).

That means Express apps can also be used with both:

HTTP:
const http = require('http')
http.createServer(app).listen(80)

HTTPS:
const https = require('https')
https.createServer(options, app).listen(443)

app.listen() returns a server object which is created by http.createServer() like below:
app.listen = function () {
  const server = http.createServer(this)
  return server.listen.apply(server, arguments)
}

# app.path()
It tells you where this app is mounted inside a bigger app.

Example:
const app = express()
const blog = express()
const blogAdmin = express()

app.use('/blog', blog)
blog.use('/admin', blogAdmin)

console.log(app.path()) // '' as app is the main app
console.log(blog.path()) // '/blog'
console.log(blogAdmin.path()) // '/blog/admin'

# app.render()
What it does:
app.render() creates an HTML string from a view template — but it doesn’t send it to the user.
Instead, it gives you the HTML as a string in the callback so you can do whatever you want with it (send it, log it, save it, etc).

How it's different from res.render():

res.render() = Renders and sends the HTML to the user.
app.render() = Renders the HTML but you have to send it yourself.

Parameters:
view: The name of the template file (like "email" or "index").
locals (optional): Data to insert into the template (like { name: 'Tobi' }).
callback: A function with (err, html) — the final HTML string comes here.

app.render('email', { name: 'Tobi' }, (err, html) => {
  if (err) return res.send('Error')
  res.send(`<h1>Email Preview</h1>${html}`)
})

# app.set(name)
app.set() is used to store settings or configuration values inside your Express app.

You can store:
Your own custom values (like a title)
Special built-in settings (like view engine, trust proxy, etc.)

Example:
app.set('title', 'My Site')
console.log(app.get('title')) // Output: My Site

This sets a custom setting called 'title' and later retrieves it using app.get().

Special Express Settings
Some setting names are special — they change how Express behaves. For example:

Setting Name	What It Does
'view engine'	Sets the template engine (like EJS, Pug)
'views'	Sets the folder where view files are stored
'trust proxy'	Tells Express to trust reverse proxy headers
'case sensitive routing'	Makes /User and /user treated differently

Boolean Settings (true/false)
If you use app.set('foo', true) or false for a Boolean setting, it’s the same as:
app.set('foo', true) = app.enable('foo')
app.set('foo', false) = app.disable('foo')
So these are just two ways of doing the same thing.

What about sub-apps?
If you mount an app inside another app (like microservices or admin panel apps), then:
Some settings are inherited by the sub-app
Some are not, especially ones that already have a default value
So if you want consistent settings across sub-apps, you may need to set them again.


# app.use()
app.use() is used to add middleware to your Express app.
Middleware is just a function that runs when a request comes in.

It can:
Run some code (like logging, checking auth, etc.)
Modify the request or response
End the response (res.send())
Or call next() to move to the next function

If you do app.use('/apple', ...), it runs for:
/apple
/apple/images
/apple/images/news, etc.

If no path is given (app.use(...)), it runs for every request.

app.use((req, res, next) => {
  console.log('Time:', Date.now())
  next()
})

this middleware runs for every request

# request and response methods

# Request
When a user sends a request to your server (like visiting a website, submitting a form, or clicking a link), Express gives you a special object called req. This object contains everything about that request.

Think of req as a box full of request details, such as:
URL parameters → Like /user/123, where 123 is the id.
Query strings → Like /search?term=apple, where term=apple is a query.
Form data (body) → If the user submits a form, it’s in req.body.
Headers → Info about the request, like what browser they're using.

Example:
app.get('/user/:id', (req, res) => {
  res.send(`user ${req.params.id}`)
})

In Express 4, req.files is no longer available on the req object by default. To access uploaded files on the req.files object, use multipart-handling middleware like busboy, multer, formidable, multiparty, connect-multiparty, or pez.


# req properties

1. req.baseUrl
The URL path on which a router instance was mounted.

The req.baseUrl property is similar to the mountpath property of the app object, except app.mountpath returns the matched path pattern(s).

Example:
const express = require('express');
const app = express();
const blog = express.Router();
const admin = express.Router();

admin.get('/get', (req, res) => {
  console.log('req.baseUrl:', req.baseUrl); // e.g., /blog/admin
  console.log('admin.mountpath:', admin.mountpath); // /admin
  res.send('Admin Home');
});

blog.use('/admin', admin);
app.use('/blog', blog);

Even if you use a path pattern or a set of path patterns to load the router, the baseUrl property returns the matched string, not the pattern(s). In the following example, the blog router is loaded on two path patterns.

app.use(['/greet', '/hello'], blog); // load the router on '/greet' and '/hello
then it gives /hello/admin

# req.body

req.body is an object that contains the data sent by the client in the body of the request (like from a form or a JSON request).

So to accept the data sent by client we have to use middleware like 

app.use(express.json()); // for JSON requests like { "name": "Kartik" }
app.use(express.urlencoded({ extended: true })); // for form submissions (HTML forms)

By default it is undefined

Example:
const express = require('express')

const app = express()

app.use(express.json()) // for parsing application/json
app.use(express.urlencoded({ extended: true })) // for parsing application/x-www-form-urlencoded

app.post('/profile', (req, res, next) => {
  console.log(req.body)
  res.json(req.body)
})

Why req.body is untrusted
req.body contains data sent by the user (or client).
That means the user can send anything, not just what you expect.
So you can’t assume the data will always be correct or safe.

So make sue you check the input data first like this:

if (typeof req.body.foo === 'string') {
  console.log(req.body.foo.toUpperCase());
} else {
  console.log('Invalid input!');
}

# req.host
req.host gives you the host from the Host HTTP header.
It includes the port number if one was used.

Example:
If a request is sent to:
http://example.com:3000

console.log(req.host); // 'example.com:3000'

# req.hostname
req.hostname is almost the same as req.host, but it removes the port.
It gives you just the host name (like example.com), not example.com:3000.

# req.ip
It gives you just the host name (like example.com), not example.com:3000.
Normally, it shows the IP of the user's device.

But if your app is behind a proxy (like a load balancer, nginx, or cloud service), then the real IP is in a special header: X-Forwarded-For.

If you enable trust proxy, Express uses that header to get the real IP.

# req.ips

It gives you all the IPs in the chain — from client → proxy1 → proxy2 → etc.
This is based on the X-Forwarded-For header.
You only get values here if trust proxy is enabled.

Without trust proxy, req.ips will just be an empty array: []

# req.params
req.params is an object that holds values from route parameters — the parts of the URL that you name using : in your route.

And its default value is empty object

req.params is usually an object, like this:
app.get('/user/:id', (req, res) => {
  console.log(req.params); // 👉 { id: '123' }
});

But when you use a RegExp route, req.params becomes an array-like object.
app.get(/^\/file\/(.*)$/, (req, res) => {
  console.log(req.params);     // 👉 [ 'images/pic.jpg' ]
  console.log(req.params[0]);  // 👉 'images/pic.jpg'
});

You can read from req.params, but if you change it in a handler, it only lasts in that handler — Express resets it for other routes or middleware.


# req.query
req.query is an object that holds data from the URL’s query string — the part that comes after ? in the URL.

Example:
GET /search?term=book&category=history

app.get('/search', (req, res) => {
  console.log(req.query);
});

Example:
GET /search?term=book&category=history

app.get('/search', (req, res) => {
  console.log(req.query);
});

We will get:
{
  term: 'book',
  category: 'history'
}

Users can send anything in the query string
Always check the type before using the data
Never trust it blindly, or your app might crash or be exploited

Yes. By default, Express uses the qs module to parse the query string.

But you can customize it using:
const qs = require('qs');
app.set('query parser', str => qs.parse(str, { /* options */ }));

For example, you could allow nested objects like:
GET /search?filter[type]=book&filter[year]=2023

This would become:
{
  filter: {
    type: "book",
    year: "2023"
  }
}


# res properties and methods

# res properties

1. res.app
This property holds a reference to the instance of the Express application that is using the middleware.
res.app is identical to the req.app property in the request object.

2. res.headersSent
Boolean property that indicates if the app sent HTTP headers for the response.

Example:
app.get('/', (req, res) => {
  console.log(res.headersSent) // false
  res.send('OK')
  console.log(res.headersSent) // true
})

3. res.locals
Use this property to set variables accessible in templates rendered with res.render. The variables set on res.locals are available within a single request-response cycle, and will not be shared between requests.

In order to keep local variables for use in template rendering between requests, use app.locals instead.

4. res.req
This property holds a reference to the request object that relates to this response object.

# res methods


1. res.end()
res.end() is a method used in Node.js/Express to end the response.
It tells the server: "I’m done sending data to the client. You can close the connection now."

use it when 
You don’t want to send any more data.
You just want to end the response quickly.

Example:
res.end()
if you want to send custom status code
res.status(404).end()

2. res.json()
Sends a JSON response. This method sends a response (with the correct content-type) that is the parameter converted to a JSON string using JSON.stringify().

The parameter can be any JSON type, including object, array, string, Boolean, number, or null, and you can also use it to convert other values to JSON.

Example:
res.json(null)
res.json({ user: 'tobi' })
res.status(500).json({ error: 'message' })

3. res.redirect()
res.redirect() is an Express method that tells the browser to go to a different URL.

Syntax:
res.redirect([statusCode], path)

path – where you want to send the user (URL or route)
statusCode – optional HTTP code (like 301 or 302)

If you don't give a status code, Express uses 302 (Found) by default, which means:
"Temporarily moved — go to this new location."

Redirects can be relative to the root of the host name. For example, if the application is on http://example.com/admin/post/new, the following would redirect to the URL http://example.com/admin:

res.redirect('/admin')
Redirects can be relative to the current URL. For example, from http://example.com/blog/admin/ (notice the trailing slash), the following would redirect to the URL http://example.com/blog/admin/post/new.

res.redirect('post/new')
Redirecting to post/new from http://example.com/blog/admin (no trailing slash), will redirect to http://example.com/blog/post/new.

If you found the above behavior confusing, think of path segments as directories (with trailing slashes) and files, it will start to make sense.

Path-relative redirects are also possible. If you were on http://example.com/admin/post/new, the following would redirect to http://example.com/admin/post:

res.redirect('..')

4. res.render()

res.render() is used in Express to:
Load a view file (like .ejs, .pug, or .hbs)
Fill it with data
Turn it into HTML
Send that HTML to the browser

Syntax:
res.render(view [, locals] [, callback])
view - name of template or file to render
locals - (optional)an object holding data to be shown in templates
callback - (optional) A function to get the HTML string manually (no auto-send)

5. res.send()

Sends the HTTP response.
The body parameter can be a Buffer object, a String, an object, Boolean, or an Array. For example:

res.send(Buffer.from('whoop'))
res.send({ some: 'json' })
res.send('<p>some html</p>')
res.status(404).send('Sorry, we cannot find that!')
res.status(500).send({ error: 'something blew up' })

This method performs many useful tasks for simple non-streaming responses: For example, it automatically assigns the Content-Length HTTP response header field and provides automatic HEAD and HTTP cache freshness support.

When the parameter is a Buffer object, the method sets the Content-Type response header field to “application/octet-stream”, unless previously defined as shown below:

res.set('Content-Type', 'text/html')
res.send(Buffer.from('<p>some html</p>'))

When the parameter is a String, the method sets the Content-Type to “text/html”:
res.send('<p>some html</p>')

When the parameter is an Array or Object, Express responds with the JSON representation:
res.send({ user: 'tobi' })
res.send([1, 2, 3])

6. res.sendStatus()

res.sendStatus(statusCode) is a shortcut method in Express that:
Sets the HTTP status code (like 200, 404, 500, etc.)
Sends the matching status message as the response body
Ends the response

Example:
res.sendStatus(404)

is same as

res.status(404).send('Not Found')

What if you give an unknown code?
res.sendStatus(999)
it will send the status code to client as there is no message for this status code is present.

7. res.sendFile()

Transfers the file at the given path. Sets the Content-Type response HTTP header field based on the filename’s extension. Unless the root option is set in the options object, path must be an absolute path to the file.

Example:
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

The method invokes the callback function fn(err) when the transfer is complete or when an error occurs. If the callback function is specified and an error occurs, the callback function must explicitly handle the response process either by ending the request-response cycle, or by passing control to the next route.

8. res.status(code)
Sets the HTTP status for the response. It is a chainable alias of Node’s response.statusCode.

Example:
res.status(403).end()
res.status(400).send('Bad Request')
res.status(404).sendFile('/absolute/path/to/404.png')

