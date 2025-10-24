const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

let tasks = [];

app.get("/", (req, res) => {
  res.render("index", { tasks: tasks });
});

app.post("/add", (req, res) => {
  const task = req.body.newTask;
  if (task.trim() !== "") {
    tasks.push({ text: task, completed: false });
  }
  res.redirect("/");
});
app.post("/complete", (req, res) => {
  const index = req.body.index;
  tasks[index].completed = !tasks[index].completed;
  res.redirect("/");
});
app.post("/delete", (req, res) => {
  const index = req.body.index;
  tasks.splice(index, 1);
  res.redirect("/");
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
