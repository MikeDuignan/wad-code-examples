// Load the Express package from node_modules.
import express from 'express';
import mysql from 'mysql2';

// Create the application and choose a port.
const app = express();
const port = 3000;

// Use EJS templates from the views folder
app.set('view engine', 'ejs');

// A pool of ready connections to the bakery database (learning-machine credentials only)
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'G00123456',
  allowPublicKeyRetrieval: true
});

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
    if (err) {
      console.error(err);
      res.status(500).render('error', { title: 'Server error', message: 'Sorry, something went wrong. Please try again later.' });
      return;
    }
    // rows is an array of objects, one for each bake
    res.render('bakes', { title: 'Our bakes', bakes: rows });
  });
});

// One bake, chosen by ?id= in the address
app.get('/bake', (req, res) => {
  // The ? is a placeholder: mysql2 escapes the value and puts it into the SQL
  pool.query('SELECT * FROM bakes WHERE id = ?', [req.query.id], (err, rows) => {
    if (err) {
      console.error(err);
      res.status(500).render('error', { title: 'Server error', message: 'Sorry, something went wrong. Please try again later.' });
      return;
    }
    console.log('Rows found: ' + rows.length);
    // No row has that id: answer 404
    if (rows.length === 0) {
      res.status(404).render('error', { title: 'Bake not found', message: 'Sorry, there is no such bake.' });
      return;
    }
    // The first row, and here the only one
    const bake = rows[0];
    res.render('bake', { title: bake.name, bake: bake });
  });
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
    res.status(400).render('problems', { title: 'Please check your message', problems: problems });
    return;
  }

  // Every check passed. Nothing is stored or emailed yet.
  res.render('thanks', { title: 'Thank you' });
});

// Anything not answered above: keep this last
app.use((req, res) => {
  res.status(404).render('error', { title: 'Page not found', message: 'Sorry, that page does not exist.' });
});

// Start listening for requests on the port.
app.listen(port, (error) => {
  if (error) {
    console.log(`The server could not start: ${error.message}`);
    return;
  }
  console.log(`Corner Bakehouse is running at http://localhost:${port}`);
});
