import axios from "axios";
import { useState } from "react";

function AddExpense({ loadExpenses }) {

 const [title,setTitle] = useState("");
 const [amount,setAmount] = useState("");
 const [category,setCategory] = useState("");
 const [date,setDate] = useState("");

 const token = localStorage.getItem("token");

 const add = async () => {

  await axios.post(
   "http://localhost:5000/expenses",
   { title, amount, category, date },
   {
    headers:{
     Authorization: "Bearer " + token
    }
   }
  );

  loadExpenses();
 };

 return(
  <div className="form">

   <input
   placeholder="Title"
   onChange={e=>setTitle(e.target.value)}
   />

   <input
   type="number"
   placeholder="Amount"
   onChange={e=>setAmount(e.target.value)}
   />

   <input
   placeholder="Category"
   onChange={e=>setCategory(e.target.value)}
   />

   <input
   type="date"
   onChange={e=>setDate(e.target.value)}
   />

   <button onClick={add}>
   Add Expense
   </button>

  </div>
 );
}

export default AddExpense;