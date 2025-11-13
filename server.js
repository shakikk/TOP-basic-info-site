const { createServer } = require('node:http');
const fs = require('fs').promises;

const hostname = '127.0.0.1';
const port = 8080;

const server = createServer((req, res) => {
  const url = req.url;

  if(url === "/"){
    fs.readFile(__dirname + "/index.html")
      .then(contents => {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html');
        res.end(contents);
      })
  }
  else if(url === "/about"){
    fs.readFile(__dirname + "/about.html")
      .then(contents => {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html');
        res.end(contents);
      })
  }
  else if(url === "/contact-me"){
    fs.readFile(__dirname + "/contact-me.html")
      .then(contents => {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html');
        res.end(contents);
      })
  }
  else{
    fs.readFile(__dirname + "/404.html")
      .then(contents => {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html');
        res.end(contents);
      })
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
