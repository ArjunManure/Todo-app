const express = require("express");
const { body, validationResult } = require("express-validator");
const Todo = require("../models/Todo");
const auth = require("../middleware/auth");

const router = express.Router();

//Send the all todos to user
router.get("/", auth, async (req, res) => {
  const todos = await Todo.find({ user: req.user.id });
  res.json(todos);
});

//Add new Todo
router.post("/", auth, [body("title").notEmpty()], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array() });
  }

  const todo = new Todo({
    user: req.user.id,
    title: req.body.title,
    description: req.body.description,
  });
  await todo.save();
  res.json(todo);
});

//updating the todo
router.put("/:id", auth, async (req, res) => {
  const { title, description, completed } = req.body;
  const todo = await Todo.findOneAndUpdate(
    {
      _id: req.params.id,
      user: req.user.id,
    },
    {
      $set: { title, description, completed },
    },
    { new: true }
  );
  if (!todo) return res.status(404).json({ msg: "Todo not found" });
  res.json(todo);
});

//Delete the todo
router.delete("/:id", auth, async (req, res) => {
  const todo = await Todo.findOneAndDelete({
    _id: req.params.id,
    user: req.user.id,
  });
  if (!todo) return res.status(404).json({ msg: "Todo not found" });
  res.json({ msg: "Todo Deleted" });
});

module.exports = router;
