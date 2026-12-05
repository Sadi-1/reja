require("dotenv").config();
const http = require("http");
const { MongoClient } = require("mongodb");
const app = require("./app");

const client = new MongoClient(
  "mongodb+srv://saydullomashirapov_db_user:cIrXy66LvlxXaCUP@cluster0.yyafv34.mongodb.net/Reja"
);

async function start() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");

    const server = http.createServer(app);
    const PORT = 3000;
    server.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.dir(err);
  }
}

start();

