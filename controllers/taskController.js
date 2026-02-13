const Task = require("../models/taskModel");

exports.getTasks = (req, res) => {
  Task.getAllTasks((err, results) => {
    if (err) throw err;
    res.render("index", { tasks: results });
  });
};

exports.addTask = (req, res) => {
  const { title } = req.body;
  Task.createTask(title, (err) => {
    if (err) throw err;
    res.redirect("/");
  });
};

exports.deleteTask = (req, res) => {
  Task.deleteTask(req.params.id, (err) => {
    if (err) throw err;
    res.redirect("/");
  });
};

exports.updateStatus = (req, res) => {
  Task.updateTaskStatus(req.params.id, "completed", (err) => {
    if (err) throw err;
    res.redirect("/");
  });
};
