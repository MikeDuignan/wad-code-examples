Week 10: Installing Node and running JavaScript outside the browser

starter holds hello.js with only its first comment line, as the video begins; finished holds hello.js and the package.json that npm init -y writes, with type changed to module. hello-with-mistake.js is the version with the browser-only document line: run it to see ReferenceError: document is not defined.

To run it (Node and npm must be installed; open a terminal in this folder, the one that holds this file):

  cd finished
  node hello.js

Press Control C in the terminal to stop the server. Run npm install once in each folder; node_modules is not included.
The address http://localhost:3000 only works on your own computer while the server is running.
