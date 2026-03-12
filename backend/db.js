const mysql = require("mysql2");

const db = mysql.createConnection({
 host:"localhost",
 user:"root",
 password:"Vardhan@5076",
 database:"expense_tracker"
});

db.connect(err=>{
 if(err) console.log(err);
 else console.log("MySQL Connected");
});

module.exports = db;