import { useEffect, useState } from "react";
import axios from "axios";
import AddExpense from "../components/AddExpense";
import ExpenseList from "../components/ExpenseList";
import ExpenseChart from "../components/ExpenseChart";

function Dashboard(){

 const [expenses,setExpenses] = useState([]);

 const token = localStorage.getItem("token");

 const loadExpenses = () => {

  axios.get(
   "http://localhost:5000/expenses",
   {
    headers:{
     Authorization:"Bearer "+token
    }
   }
  )
  .then(res=>setExpenses(res.data));

 };

 useEffect(()=>{
  loadExpenses();
 },[]);

 const logout = () => {
  localStorage.removeItem("token");
  window.location.reload();
 };

 return(

  <div className="container">

   <div className="header">

    <h1>Expense Tracker</h1>

    <button onClick={logout} className="logout">
     Logout
    </button>

   </div>

   <AddExpense loadExpenses={loadExpenses}/>

   <ExpenseChart expenses={expenses}/>

   <ExpenseList
    expenses={expenses}
    loadExpenses={loadExpenses}
   />

  </div>

 );

}

export default Dashboard;