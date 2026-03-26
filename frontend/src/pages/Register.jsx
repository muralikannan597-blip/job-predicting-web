import { useState } from "react";
import { registerUser } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register(){

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleSubmit = async(e)=>{
    e.preventDefault();

    try{

      await registerUser({email,password});

      alert("Registration successful");

      navigate("/login");

    }catch(err){

      alert("Registration failed");

    }

  }

  return(

    <div className="container">

      <div className="card">

        <h2>Register</h2>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <input
              placeholder="Email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />
          </div>

          <button type="submit">Register</button>

        </form>

      </div>

    </div>
  )
}