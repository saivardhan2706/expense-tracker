import axios from "axios";

function ExpenseList({expenses,loadExpenses}){

 const token = localStorage.getItem("token");

 const del = async(id)=>{

  await axios.delete(
   "http://localhost:5000/expenses/"+id,
   {headers:{authorization:token}}
  );

  loadExpenses();

 };

 return(

  <div>

   {expenses.map(e=>(
    <div key={e.id} className="expense">

     <div>

      <h3>{e.title}</h3>
      <p>{e.category}</p>

     </div>

     <div>

      ₹{e.amount}

      <button onClick={()=>del(e.id)}>
      Delete
      </button>

     </div>

    </div>
   ))}

  </div>

 )

}

export default ExpenseList;