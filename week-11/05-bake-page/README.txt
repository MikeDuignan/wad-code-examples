Week 11, video 5: A page for each bake, and the contact form

starter is the finished folder from video 4. finished adds a bake.ejs page for one bake, read from MySQL with a placeholder so the
id cannot change the query, a four oh four page for a bake that does not exist, and the contact form answered with thanks.ejs or
problems.ejs.

To run it (Node, npm and MySQL must be installed, and MySQL must be running with your database loaded; see video 2):

  cd finished
  npm install
  node --watch app.js

Then open http://localhost:3000/bakes

Press Control C in the terminal to stop the server. Run npm install once in each folder; node_modules is not included.
In app.js the database name G00123456 is the example from the video: change it to your own student ID. The password root is the
example for a learning machine only; use whatever password you chose when you installed MySQL.
