const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, 'http://localhost');


  if (req.method === 'GET' && parsedUrl.pathname === '/sum') {
    

    const aStr = parsedUrl.searchParams.get('a');
    const bStr = parsedUrl.searchParams.get('b');

    if (aStr === null || bStr === null || aStr.trim() === '' || bStr.trim() === '') {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: "Invalid numbers" }));
    }


    const a = Number(aStr);
    const b = Number(bStr);

  
    if (Number.isNaN(a) || Number.isNaN(b)) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: "Invalid numbers" }));
    }


    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ sum: a + b }));

  } else {

    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(Number(port), () => {

});