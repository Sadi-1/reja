console.log("Server is running...");

const express = require('express');
const app = express();
const http = require('http');

// app.get('/', (req, res) => {
//   res.send('Hello, World!');
// });

// app.listen(port, () => {
//   console.log(`Server is listening on http://localhost:${port}`);
// }); 

// 1 kirish code

app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2 Session code

// 3 view engine code
app.set('views', 'views');
app.set('view engine', 'ejs');

// 4 routing code
app.get("/hello",  function(req, res){
    res.end(`<h1>Hello World</h1>`);
  });

app.get("/gift",  function(req, res){
  res.end(`<h1> Siz sovgalar bolimidasiz</h1>`);
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

