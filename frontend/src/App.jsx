import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {

  const token = localStorage.getItem("token");
  const [showRegister, setShowRegister] = useState(false);

  if (token) {
    return <Dashboard />;
  }

  return (
    <div>

      {showRegister ? <Register /> : <Login />}

      <p style={{textAlign:"center",marginTop:"10px"}}>

        {showRegister ? "Already have account?" : "New user?"}

        <button
          onClick={() => setShowRegister(!showRegister)}
          style={{marginLeft:"10px"}}
        >
          {showRegister ? "Login" : "Register"}
        </button>

      </p>

    </div>
  );
}

export default App;