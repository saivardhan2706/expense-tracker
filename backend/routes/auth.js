const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

router.post("/register", async (req, res) => {

 const { name, email, password } = req.body;

 const hashedPassword = await bcrypt.hash(password, 10);

 db.query(
  "INSERT INTO users (name,email,password) VALUES (?,?,?)",
  [name, email, hashedPassword],
  (err) => {

   if (err) return res.json(err);

   res.json("User registered");

  }
 );

});

router.post("/login", (req, res) => {

 const { email, password } = req.body;

 db.query(
  "SELECT * FROM users WHERE email=?",
  [email],
  async (err, result) => {

   if (err) return res.json(err);

   if (result.length === 0)
    return res.json("User not found");

   const valid = await bcrypt.compare(
    password,
    result[0].password
   );

   if (!valid)
    return res.json("Wrong password");

   const token = jwt.sign(
    { id: result[0].id },
    "secretkey"
   );

   res.json({ token });

  }
 );

});

module.exports = router;