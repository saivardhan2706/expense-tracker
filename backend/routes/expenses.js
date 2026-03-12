const express = require("express");
const router = express.Router();
const db = require("../db");
const auth = require("../middleware/authMiddleware");

router.get("/", auth, (req, res) => {

 const userId = req.user.id;

 db.query(
  "SELECT * FROM expenses WHERE user_id=? ORDER BY date DESC",
  [userId],
  (err, result) => {

   if (err) return res.json(err);

   res.json(result);

  }
 );

});

router.post("/", auth, (req, res) => {

 const { title, amount, category, date } = req.body;

 const userId = req.user.id;

 db.query(
  "INSERT INTO expenses (user_id,title,amount,category,date) VALUES (?,?,?,?,?)",
  [userId, title, amount, category, date],
  (err) => {

   if (err) return res.json(err);

   res.json("Expense added");

  }
 );

});

router.delete("/:id", auth, (req, res) => {

 db.query(
  "DELETE FROM expenses WHERE id=?",
  [req.params.id],
  (err) => {

   if (err) return res.json(err);

   res.json("Deleted");

  }
 );

});

module.exports = router;