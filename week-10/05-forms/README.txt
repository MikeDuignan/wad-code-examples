Week 10: Forms on the server: GET and POST

starter is the finished folder from the previous video. finished adds express.urlencoded, the bake chooser form in public/index.html, action="/contact" in public/contact.html, and app.post('/contact', ...), which checks every field and answers 400 with the problems or a thank-you page.

To run it (Node and npm must be installed; open a terminal in this folder, the one that holds this file):

  cd finished
  npm install
  node --watch app.js

Then open http://localhost:3000/contact.html

Press Control C in the terminal to stop the server. Run npm install once in each folder; node_modules is not included.
The address http://localhost:3000 only works on your own computer while the server is running.
