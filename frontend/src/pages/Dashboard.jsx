// // import { useEffect, useState } from "react";
// // import { getHistory } from "../services/api";

// // export default function Dashboard(){

// //   const [history,setHistory] = useState([]);

// //   useEffect(()=>{
// //     loadHistory();
// //   },[]);

// //   const loadHistory = async()=>{
// //     const res = await getHistory();
// //     setHistory(res.data.history);
// //   }

// //   return(
// //     <div className="container">

// //       <h2>Prediction History</h2>

// //       {history.map((item,index)=>(
// //         <div key={index} className="card" style={{marginBottom:"20px"}}>

// //           <p><b>Degree:</b> {item.degree}</p>
// //           <p><b>Specialization:</b> {item.specialization}</p>
// //           <p><b>CGPA:</b> {item.cgpa}</p>

// //           <p><b>Predictions:</b></p>

// //           {item.predictions.map((p,i)=>(
// //             <p key={i}>
// //               {p.role} — {p.confidence}
// //             </p>
// //           ))}

// //         </div>
// //       ))}

// //     </div>
// //   )
// // }







// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function Dashboard(){

//   const [history,setHistory] = useState([]);

//   useEffect(()=>{

//     axios.get("http://127.0.0.1:8000/predict/history")
//     .then(res=>{
//       setHistory(res.data.history);
//     });

//   },[])

//   return(

//     <div className="container">

//       <h2>Prediction History</h2>

//       <table>

//         <thead>
//           <tr>
//             <th>Degree</th>
//             <th>Specialization</th>
//             <th>CGPA</th>
//             <th>Top Prediction</th>
//           </tr>
//         </thead>

//         <tbody>

//           {history.map((item,index)=>{

//             const topPrediction = item.predictions[0]?.role;

//             return(

//               <tr key={index}>
//                 <td>{item.degree}</td>
//                 <td>{item.specialization}</td>
//                 <td>{item.cgpa}</td>
//                 <td>{topPrediction}</td>
//               </tr>

//             )
//           })}

//         </tbody>

//       </table>

//     </div>

//   )
// }




// import { useEffect, useState } from "react";
// import axios from "axios";
// import PredictionChart from "../components/PredictionChart";

// export default function Dashboard(){

//   const [history,setHistory] = useState([]);

//   useEffect(()=>{

//     axios.get("http://127.0.0.1:8000/predict/history")
//     .then(res=>{
//       setHistory(res.data.history);
//     });

//   },[])

//   const latest = history[0];

//   return(

//     <div className="container">

//       <h1>AI Career Dashboard</h1>

//       {/* Latest Prediction Card */}

//       {latest && (

//         <div className="latest-card">

//           <h2>Latest Prediction</h2>

//           <p>
//             <strong>Role:</strong> {latest.predictions[0]?.role}
//           </p>

//           <p>
//             <strong>Confidence:</strong> {latest.predictions[0]?.confidence}
//           </p>

//         </div>

//       )}

//       {/* Chart */}

//       <h2>Prediction Analytics</h2>

//       <PredictionChart history={history}/>

//       {/* History Table */}

//       <h2>Prediction History</h2>

//       <table>

//         <thead>

//           <tr>
//             <th>Degree</th>
//             <th>Specialization</th>
//             <th>CGPA</th>
//             <th>Top Prediction</th>
//           </tr>

//         </thead>

//         <tbody>

//           {history.map((item,index)=>{

//             const topPrediction = item.predictions[0]?.role;

//             return(

//               <tr key={index}>
//                 <td>{item.degree}</td>
//                 <td>{item.specialization}</td>
//                 <td>{item.cgpa}</td>
//                 <td>{topPrediction}</td>
//               </tr>

//             )

//           })}

//         </tbody>

//       </table>

//     </div>

//   )
// }












import { useEffect, useState } from "react";
import axios from "axios";
import PredictionChart from "../components/PredictionChart";

export default function Dashboard(){

  const [history,setHistory] = useState([]);

  useEffect(()=>{

    const token = localStorage.getItem("token");

    axios.get(
      "http://127.0.0.1:8000/predict/history",
      {
        headers:{
          Authorization:`Bearer ${token}`
        }
      }
    )
    .then(res=>{
      setHistory(res.data.history);
    });

  },[])

  const latest = history[0];

  return(

    <div className="container">

      <h1>AI Career Dashboard</h1>

      {/* Latest Prediction */}

      {latest && (

        <div className="latest-card">

          <h2>Latest Prediction</h2>

          <p>
            <strong>Role:</strong> {latest.predictions[0]?.role}
          </p>

          <p>
            <strong>Confidence:</strong> {latest.predictions[0]?.confidence}
          </p>

        </div>

      )}

      {/* Chart */}

      <h2>Prediction Analytics</h2>

      <PredictionChart history={history}/>

      {/* History Table */}

      <h2>Prediction History</h2>

      <table>

        <thead>

          <tr>
            <th>Degree</th>
            <th>Specialization</th>
            <th>CGPA</th>
            <th>Top Prediction</th>
          </tr>

        </thead>

        <tbody>

          {history.map((item,index)=>{

            const topPrediction = item.predictions[0]?.role;

            return(

              <tr key={index}>
                <td>{item.degree}</td>
                <td>{item.specialization}</td>
                <td>{item.cgpa}</td>
                <td>{topPrediction}</td>
              </tr>

            )

          })}

        </tbody>

      </table>

    </div>

  )
}