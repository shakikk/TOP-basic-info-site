const express = require("express");
const app = express();
const fs = require('fs').promises;

const PORT = 8080;

app.get("/", (req,res) => res.sendFile(__dirname + "/index.html"));
app.get("/about", (req,res) => res.sendFile(__dirname + "/about.html"));
app.get("/contact-me", (req,res) => res.sendFile(__dirname + "/contact-me.html"));
app.get('/*splat', (req,res) => res.sendFile(__dirname + "/404.html"));

app.listen(PORT, (error) => {
  if(error){
    throw(error);
  }
  console.log(`basic info site, but with express on ${PORT}`)
})