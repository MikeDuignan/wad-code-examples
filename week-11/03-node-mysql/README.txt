Week 11, video 3: Connecting Node to MySQL

starter is the finished folder from Week 10 video 5, with the two new bake pictures added to public/images. finished adds the mysql2
package, a pool of connections, and a /bakes route that reads the bakes from MySQL instead of the array in app.js, with an error page
for when the query fails.

To run it (Node, npm and MySQL must be installed, and MySQL must be running with your database loaded; see video 2):

  cd finished
  npm install
  node --watch app.js

Then open http://localhost:3000/bakes

Press Control C in the terminal to stop the server. Run npm install once in each folder; node_modules is not included.
In app.js the database name G00123456 is the example from the video: change it to your own student ID. The password root is the
example for a learning machine only; use whatever password you chose when you installed MySQL.
