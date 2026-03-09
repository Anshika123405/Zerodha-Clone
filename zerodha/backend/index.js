require("dotenv").config();
const express = require("express");


const mongoose = require("mongoose");
const PORT = process.env.PORT || 3002;
const URL = process.env.Mongo_url;
const app = express();


app.get()
// const port = 3002;
app.listen(PORT, () => {
  console.log("uuuuu");
  mongoose.connect(URL);
  console.log("bach gai beta");
});
