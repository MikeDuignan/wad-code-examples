Week 11, video 4: Templates with EJS

starter is the finished folder from video 3. finished adds the ejs package, a views folder with bakes.ejs, error.ejs and the shared
partials/header.ejs and partials/footer.ejs, a Bootstrap card for each bake, and res.render in place of the strings built in app.js.

To run it (Node, npm and MySQL must be installed, and MySQL must be running with your database loaded; see video 2):

  cd finished
  npm install
  node --watch app.js

Then open http://localhost:3000/bakes

Press Control C in the terminal to stop the server. Run npm install once in each folder; node_modules is not included.
In app.js the database name G00123456 is the example from the video: change it to your own student ID. The password root is the
example for a learning machine only; use whatever password you chose when you installed MySQL.
