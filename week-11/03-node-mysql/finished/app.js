// Load the Express package from node_modules.
import express from 'express';
import mysql from 'mysql2';

// Create the application and choose a port.
const app = express();
const port = 3000;

// A pool of ready connections to the bakery database (learning-machine credentials only).
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'G00123456',
  allowPublicKeyRetrieval: true,
});

// The bakes for sale: one object for each bake, like rows in a table.
const bakes = [
  {
    id: 1,
    name: 'Scones',
    price: 2.5,
    description: 'Light and golden, baked each morning.',
    image: 'scone.jpg',
  },
  {
    id: 2,
    name: 'Sourdough',
    price: 4.5,
    description: 'A slow-risen loaf with a crisp crust.',
    image: 'sourdough.jpg',
  },
  {
    id: 3,
    name: 'Brownies',
    price: 3,
    description: 'Rich chocolate squares.',
    image: 'brownie.jpg',
  },
];

// Wrap some content in a complete HTML page that uses Bootstrap.
function page(title, content) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | Corner Bakehouse</title>
    <link rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css"
      integrity="sha384-yEPZ7jP9S0QKiUQ0m3jjsO4ProIW7wvR9gXkI7JOGa2XVsw53Yke2bsdkBbjmmiX"
      crossorigin="anonymous">
  </head>
  <body>
    <main class="container py-4">
      ${content}
    </main>
  </body>
</html>`;
}

// Write a line in the terminal for every request.
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Send any file in the public folder that a browser asks for.
app.use(express.static('public'));

// Read form fields sent with POST into req.body.
app.use(express.urlencoded({ extended: false }));

// The list of bakes.
app.get('/bakes', (req, res) => {
  pool.query('SELECT * FROM bakes', (err, rows) => {
    // A database problem: the details go to the terminal, an apology to the visitor.
    if (err) {
      console.error(err);
      res.status(500).send(page('Server error', '<h1>Sorry, something went wrong</h1><p>Please try again later.</p>'));
      return;
    }
    let list = '';
    for (const bake of rows) {
      list += `
          <li><a href="/bake?id=${bake.id}">${bake.name}</a></li>`;
    }
    res.send(page('Our bakes', `
        <h1>Our bakes</h1>
        <ul>${list}
        </ul>`));
  });
});

// One bake, chosen by the id in the query string, as in /bake?id=2.
app.get('/bake', (req, res) => {
  const id = Number(req.query.id);
  const bake = bakes.find((item) => item.id === id);
  if (bake === undefined) {
    res.status(404).send(page('Bake not found', `
      <h1>Bake not found</h1>
      <p>Sorry, there is no bake with that number.</p>
      <p><a href="/bakes">See all our bakes</a></p>`));
    return;
  }
  res.send(page(bake.name, `
      <h1>${bake.name}</h1>
      <img src="/images/${bake.image}" alt="${bake.name}"
        class="img-fluid rounded mb-3" width="480">
      <p>${bake.description}</p>
      <p>Price: ${bake.price.toFixed(2)} euro</p>
      <p><a href="/bakes">See all our bakes</a></p>`));
});

// The contact form, sent with POST to /contact.
app.post('/contact', (req, res) => {
  console.log(req.body);

  // Read each field as text, without spaces at either end.
  const fullName = (req.body.fullName || '').trim();
  const email = (req.body.email || '').trim();
  const subject = req.body.subject;
  const message = (req.body.message || '').trim();

  // Check every field again: browser checks can be switched off.
  const problems = [];
  if (fullName === '') {
    problems.push('Enter your name.');
  }
  // A simple check: an @ and a dot somewhere in the address.
  if (!email.includes('@') || !email.includes('.')) {
    problems.push('Enter an email address, such as ann@example.com.');
  }
  // Only the two subjects that the form offers.
  if (!['collection', 'products'].includes(subject)) {
    problems.push('Choose a subject.');
  }
  if (message.length < 10) {
    problems.push('Write a message of at least 10 characters.');
  }

  // Any problems: answer 400, Bad Request, and list them.
  if (problems.length > 0) {
    let list = '';
    for (const problem of problems) {
      list += `
        <li>${problem}</li>`;
    }
    res.status(400).send(page('Please check your message', `
      <h1>Please check your message</h1>
      <ul>${list}
      </ul>
      <p><a href="/contact.html">Back to the form</a></p>`));
    return;
  }

  // Every check passed. Nothing is stored or emailed yet.
  res.send(page('Thank you', `
      <h1>Thank you</h1>
      <p>Your message reached the bakery's server.</p>
      <p><a href="/">Back to the home page</a></p>`));
});

// Anything else gets a friendly 404 page. Keep this last.
app.use((req, res) => {
  res.status(404).send(page('Page not found', `
      <h1>Page not found</h1>
      <p>Sorry, that page does not exist.</p>
      <p><a href="/">Back to the home page</a></p>`));
});

// Start listening for requests on the port.
app.listen(port, (error) => {
  if (error) {
    console.log(`The server could not start: ${error.message}`);
    return;
  }
  console.log(`Corner Bakehouse is running at http://localhost:${port}`);
});
