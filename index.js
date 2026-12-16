import { createServer } from 'node:http';

function renderPage(path) {
  switch (path) {
    case '/about':
      return '<h1>about us page</h1>';
    case '/contact':
      return '<h1>contact us page</h1>';
    default:
      return '<h1>Hello World!</h1><h2>My name is mepoliakov-dot</h2>';
  }
}

const site = createServer((req, res) => {
  const path = req.url.split('?')[0];
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(renderPage(path));
});

site.listen(3000, '127.0.0.1', () => {
  console.log('HTTP site ready on port 3000');
});
