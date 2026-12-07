import mongoose from "mongoose";
import model from "./model";

export default function Lab6(app) {
  const getStatus = (req, res) => {
    res.json({
      mongo: mongoose.connection.readyState === 1,
      note: process.env.DATABASE_CONNECTION_STRING
        ? "DATABASE_CONNECTION_STRING is configured"
        : "DATABASE_CONNECTION_STRING not set",
    });
  };
  const findTodos = async (req, res) => {
    const { completed } = req.query;
    if (completed) {
      const todos = await model.find({ completed: completed === "true" });
      res.json(todos);
      return;
    }
    const todos = await model.find();
    res.json(todos);
  };
  const findTodoById = async (req, res) => {
    const todo = await model.findById(req.params.todoId);
    res.json(todo);
  };
  const createTodo = async (req, res) => {
    const todo = await model.create(req.body);
    res.json(todo);
  };
  const updateTodo = async (req, res) => {
    const status = await model.updateOne({ _id: req.params.todoId }, { $set: req.body });
    res.json(status);
  };
  const deleteTodo = async (req, res) => {
    const status = await model.deleteOne({ _id: req.params.todoId });
    res.json(status);
  };
  app.get("/lab6/status", getStatus);
  app.get("/lab6/todos", findTodos);
  app.get("/lab6/todos/:todoId", findTodoById);
  app.post("/lab6/todos", createTodo);
  app.put("/lab6/todos/:todoId", updateTodo);
  app.delete("/lab6/todos/:todoId", deleteTodo);
}
