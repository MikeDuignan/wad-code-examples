Week 10, video 1: How the web works: architecture and HTTP

This video has no code to type. It watches real requests in Chrome's Network
tab on example.com, and shows the same HTML sent as text/html and as text/plain
by a small test server.

test-server.js is that test server. It is here for you to try once Node is
installed (next video). It needs nothing to install, only Node:

  node test-server.js

Then open http://localhost:3000/as-html, /as-text and /broken in Chrome with
the Network tab open (F12). Press Control C in the terminal to stop it.
