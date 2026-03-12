const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/auth");
const expenseRoutes = require("./routes/expenses");

app.use("/auth", authRoutes);
app.use("/expenses", expenseRoutes);

app.listen(5000, () => {
 console.log("Server running on port 5000");
});