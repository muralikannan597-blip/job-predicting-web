// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { predictJob } from "../services/api";
// import JobChart from "../components/JobChart";

// export default function Predict(){

//   const navigate = useNavigate();

//   const [degree,setDegree] = useState("");
//   const [specialization,setSpecialization] = useState("");
//   const [cgpa,setCgpa] = useState("");
//   const [results,setResults] = useState([]);

//   // Protect page (require login)
//   useEffect(()=>{
//     const token = localStorage.getItem("token");

//     if(!token){
//       navigate("/login");
//     }
//   },[navigate]);

//   const handleSubmit = async(e)=>{
//     e.preventDefault();

//     const response = await predictJob({
//       degree,
//       specialization,
//       cgpa: parseFloat(cgpa)
//     });

//     setResults(response.data.predictions);
//   }

//   return(

//     <div className="container">

//       <div className="card">

//         <h2>AI Job Role Predictor</h2>

//         <form onSubmit={handleSubmit}>

//           <div className="form-group">
//             <label>Degree</label>
//             <select value={degree} onChange={(e)=>setDegree(e.target.value)}>
//               <option value="">Select Degree</option>
//               <option>B.Tech</option>
//               <option>B.Sc</option>
//               <option>BCA</option>
//               <option>M.Tech</option>
//               <option>MBA</option>
//               <option>B.Com</option>
//             </select>
//           </div>

//           <div className="form-group">
//             <label>Specialization</label>
//             <select value={specialization} onChange={(e)=>setSpecialization(e.target.value)}>
//               <option value="">Select Specialization</option>
//               <option>Computer Science</option>
//               <option>Artificial Intelligence</option>
//               <option>Information Technology</option>
//               <option>Data Science</option>
//               <option>Electronics</option>
//               <option>Mechanical</option>
//               <option>Civil</option>
//               <option>Statistics</option>
//               <option>Mathematics</option>
//               <option>Finance</option>
//               <option>Marketing</option>
//               <option>HR</option>
//             </select>
//           </div>

//           <div className="form-group">
//             <label>CGPA</label>
//             <input
//               type="number"
//               step="0.1"
//               value={cgpa}
//               onChange={(e)=>setCgpa(e.target.value)}
//             />
//           </div>

//           <button type="submit">Predict Job Role</button>

//         </form>

//       </div>

//       <div className="results">

//         {results.map((job,index)=>{

//           const value = parseFloat(job.confidence)

//           return(
//             <div className="job-card" key={index}>

//               <h3>{job.role}</h3>
//               <p>{job.confidence}</p>

//               <div className="progress-bar">
//                 <div
//                   className="progress"
//                   style={{width:value+"%"}}
//                 ></div>
//               </div>

//             </div>
//           )
//         })}

//       </div>

//       <JobChart predictions={results} />

//     </div>
//   )
// }













import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { predictJob } from "../services/api";
import JobChart from "../components/JobChart";

export default function Predict(){

  const navigate = useNavigate();

  const [degree,setDegree] = useState("");
  const [specialization,setSpecialization] = useState("");
  const [cgpa,setCgpa] = useState("");
  const [results,setResults] = useState([]);

  // Protect page (require login)
  useEffect(()=>{

    const token = localStorage.getItem("token");

    if(!token){
      navigate("/login");
    }

  },[navigate]);


  const handleSubmit = async(e)=>{
    e.preventDefault();

    // basic validation
    if(!degree || !specialization || !cgpa){
      alert("Please fill all fields");
      return;
    }

    try{

      const response = await predictJob({
        degree,
        specialization,
        cgpa: parseFloat(cgpa)
      });

      setResults(response.data.predictions);

    }catch(err){

      if(err.response?.status === 401){

        alert("Session expired. Please login again.");

        localStorage.removeItem("token");

        navigate("/login");

      }else{

        alert("Prediction failed. Try again.");

      }

    }

  }


  return(

    <div className="container">

      <div className="card">

        <h2>AI Job Role Predictor</h2>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Degree</label>
            <select value={degree} onChange={(e)=>setDegree(e.target.value)}>
              <option value="">Select Degree</option>
              <option>B.Tech</option>
              <option>B.Sc</option>
              <option>BCA</option>
              <option>M.Tech</option>
              <option>MBA</option>
              <option>B.Com</option>
            </select>
          </div>

          <div className="form-group">
            <label>Specialization</label>
            <select value={specialization} onChange={(e)=>setSpecialization(e.target.value)}>
              <option value="">Select Specialization</option>
              <option>Computer Science</option>
              <option>Artificial Intelligence</option>
              <option>Information Technology</option>
              <option>Data Science</option>
              <option>Electronics</option>
              <option>Mechanical</option>
              <option>Civil</option>
              <option>Statistics</option>
              <option>Mathematics</option>
              <option>Finance</option>
              <option>Marketing</option>
              <option>HR</option>
            </select>
          </div>

          <div className="form-group">
            <label>CGPA</label>
            <input
              type="number"
              step="0.1"
              value={cgpa}
              onChange={(e)=>setCgpa(e.target.value)}
            />
          </div>

          <button type="submit">Predict Job Role</button>

        </form>

      </div>


      {/* Prediction Results */}

      <div className="results">

        {results.map((job,index)=>{

          const value = parseFloat(job.confidence)

          return(
            <div className="job-card" key={index}>

              <h3>{job.role}</h3>
              <p>{job.confidence}</p>

              <div className="progress-bar">
                <div
                  className="progress"
                  style={{width:value+"%"}}
                ></div>
              </div>

            </div>
          )
        })}

      </div>


      {/* Chart */}

      {results.length > 0 && (
        <JobChart predictions={results} />
      )}

    </div>
  )
}