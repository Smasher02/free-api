const express = require("express");
const app = express();

app.use(express.json());

let items = [];

/* GET */
app.get("/items", (req, res) => {
  res.json(items);
});

/* POST */
app.post("/items", (req, res) => {
  items.push(req.body);
  res.status(201).json(req.body);
});

/* PUT */
app.put("/items/:id", (req, res) => {
  items[req.params.id] = req.body;
  res.json(req.body);
});

/* PATCH */
app.patch("/items/:id", (req, res) => {
  items[req.params.id] = {
    ...items[req.params.id],
    ...req.body
  };
  res.json(items[req.params.id]);
});

/* DELETE */
app.delete("/items/:id", (req, res) => {
  items.splice(req.params.id, 1);
  res.status(204).send();
});

/* Health */
app.get("/health", (req, res) => {
  res.send("API is running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Running on ${PORT}`));
