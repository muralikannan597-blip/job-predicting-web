// import { useState } from "react";
// import { loginUser } from "../services/api";

// export default function Login(){

//   const [email,setEmail] = useState("");
//   const [password,setPassword] = useState("");

//   const handleSubmit = async(e)=>{
//     e.preventDefault();

//     const response = await loginUser({email,password});

//     localStorage.setItem("token",response.data.access_token);

//     alert("Login successful");
//   }

//   return(
//     <div className="container">

//       <div className="card">

//         <h2>Login</h2>

//         <form onSubmit={handleSubmit}>

//           <div className="form-group">
//             <input
//               placeholder="Email"
//               value={email}
//               onChange={(e)=>setEmail(e.target.value)}
//             />
//           </div>

//           <div className="form-group">
//             <input
//               type="password"
//               placeholder="Password"
//               value={password}
//               onChange={(e)=>setPassword(e.target.value)}
//             />
//           </div>

//           <button type="submit">Login</button>
//             <p style={{marginTop:"15px"}}>
//                  Don't have an account? 
//                  <a href="/register"> Register here</a>
//                </p>
//         </form>

//       </div>

//     </div>
//   )
// }











import { useState } from "react";
import { loginUser } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login(){

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async(e)=>{
    e.preventDefault();

    try{

      const response = await loginUser({email,password});

      localStorage.setItem("token",response.data.access_token);

      alert("Login successful");

      navigate("/predict");

    }catch(err){

      alert("Invalid email or password");

    }
  }

  return(
    <div className="container">

      <div className="card">

        <h2>Login</h2>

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

          <button type="submit">Login</button>

          <p style={{marginTop:"15px"}}>
            Don't have an account?
            <a href="/register"> Register here</a>
          </p>

        </form>

      </div>

    </div>
  )
}