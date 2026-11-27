// Load the Express package from node_modules.
import express from 'express';

// Create the application and choose a port.
const app = express();
const port = 3000;

// Send any file in the public folder that a browser asks for.
app.use(express.static('public'));

// Start listening for requests on the port.
app.listen(port, (error) => {
  if (error) {
    console.log(`The server could not start: ${error.message}`);
    return;
  }
  console.log(`Corner Bakehouse is running at http://localhost:${port}`);
});
