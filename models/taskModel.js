const db = require("../config/db");

exports.getAllTasks = (callback) => {
  db.query("SELECT * FROM tasks", callback);
};

exports.createTask = (title, callback) => {
  db.query("INSERT INTO tasks (title) VALUES (?)", [title], callback);
};

exports.deleteTask = (id, callback) => {
  db.query("DELETE FROM tasks WHERE id = ?", [id], callback);
};

exports.updateTaskStatus = (id, status, callback) => {
  db.query("UPDATE tasks SET status = ? WHERE id = ?", [status, id], callback);
};
