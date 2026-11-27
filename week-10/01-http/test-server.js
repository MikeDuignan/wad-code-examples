// test-server.js: a tiny web server for looking at HTTP in the browser.
// It uses only what comes with Node, so there is nothing to install.
// Run it with: node test-server.js
// Then open the addresses listed in the terminal and watch the Network tab.
import http from 'node:http';

const port = 3000;

// The same page of HTML is sent twice, with two different labels.
const page = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Corner Bakehouse</title>
</head>
<body>
  <h1>Corner Bakehouse</h1>
  <p>Fresh bread every morning.</p>
</body>
</html>
`;

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  if (req.url === '/as-html') {
    // Labelled text/html, so the browser builds a page.
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(page);
  } else if (req.url === '/as-text') {
    // Labelled text/plain, so the browser shows the tags as text.
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(page);
  } else if (req.url === '/broken') {
    // A status code in the 500 family: the fault is on the server.
    res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<title>Error</title></head><body>
<p>Something went wrong on the server.</p></body></html>`);
  } else {
    // Anything else: a short list of the addresses to try.
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<title>Test server</title></head><body>
<ul>
  <li><a href="/as-html">/as-html</a></li>
  <li><a href="/as-text">/as-text</a></li>
  <li><a href="/broken">/broken</a></li>
</ul>
</body></html>`);
  }
});

server.listen(port, () => {
  console.log(`Test server running at http://localhost:${port}`);
  console.log('Try /as-html, /as-text and /broken. Press Control C to stop.');
});
