require('dotenv').config();

const express = require("express");
const postRoutes = require("./routes/postRoutes");
const bodyParser = require('body-parser');
const port = 3000;

const app = express();
app.use(express.json());
app.use(bodyParser.json())

app.get("/", (req, res) => {
  res.send("Hello World! Good");
});

app.use("/api", postRoutes)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
