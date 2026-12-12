

require("dotenv").config();
const http = require("http");
const { MongoClient } = require("mongodb");

const client = new MongoClient("mongodb+srv://saydullomashirapov_db_user:cIrXy66LvlxXaCUP@cluster0.yyafv34.mongodb.net/Reja/"
);

async function start() {
  try {
    await client.connect();
    console.log("MongoDB connection succeed");
    module.exports = client;

    const app = require("./app");
    const server = http.createServer(app);
    const PORT = 3011;
    server.listen(PORT, () => {
      console.log(`The server is running successfully on port: ${PORT}`);
    });
  } catch (err) {
    console.log("ERROR on connection MongoDB", err);
  }
}

start();