// export default function Home(){

//   return(

//     <div className="container">

//       <h1>AI Career Prediction System</h1>

//       <p>
//         Enter your education details to discover the most suitable
//         career paths using machine learning.
//       </p>

//     </div>

//   )
// }










// import bg from "../assets/bg.webp";

// export default function Home(){

//   return(

//     <div
//       style={{
//         backgroundImage:`url(${bg})`,
//         backgroundSize:"cover",
//         backgroundPosition:"center",
//         minHeight:"90vh",
//         display:"flex",
//         alignItems:"center",
//         justifyContent:"center"
//       }}
//     >

//       <div
//         style={{
//           background:"rgba(0,0,0,0.6)",
//           padding:"40px",
//           borderRadius:"10px",
//           maxWidth:"700px",
//           textAlign:"center"
//         }}
//       >

//         <h1>AI Career Recommendation System</h1>

//         <p style={{marginTop:"15px"}}>
//           Discover the best career path based on your education,
//           specialization, and academic performance using
//           Machine Learning.
//         </p>

//         <p style={{marginTop:"15px"}}>
//           Our AI model analyzes your academic profile and predicts
//           the most suitable career roles such as:
//         </p>

//         <ul style={{marginTop:"15px", textAlign:"left"}}>
//           <li>Data Scientist</li>
//           <li>Machine Learning Engineer</li>
//           <li>Data Analyst</li>
//           <li>Backend Developer</li>
//           <li>Software Engineer</li>
//         </ul>

//         <p style={{marginTop:"15px"}}>
//           Start by registering an account and predicting your
//           career path instantly.
//         </p>

//       </div>

//     </div>

//   )
// }



import { Link } from "react-router-dom";

export default function Home(){

  return(

    <div
      style={{
        backgroundImage: "url('/bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >

      <div
        style={{
          background: "rgba(0,0,0,0.65)",
          padding: "40px",
          borderRadius: "12px",
          maxWidth: "750px",
          textAlign: "center",
          color: "white"
        }}
      >

        <h1 style={{fontSize:"38px"}}>
          AI Career Recommendation System
        </h1>

        <p style={{marginTop:"20px", fontSize:"18px"}}>
          Discover the most suitable career path based on your
          education background using Machine Learning.
        </p>

        <p style={{marginTop:"15px"}}>
          Our AI model analyzes your degree, specialization,
          and CGPA to predict the best career opportunities.
        </p>

        <h3 style={{marginTop:"25px"}}>Possible Career Predictions</h3>

        <ul style={{marginTop:"10px", textAlign:"left"}}>
          <li>Data Scientist</li>
          <li>Machine Learning Engineer</li>
          <li>Data Analyst</li>
          <li>Backend Developer</li>
          <li>Software Engineer</li>
        </ul>

        <p style={{marginTop:"20px"}}>
          Start exploring your future career now.
        </p>

        <Link to="/predict">
          <button
            style={{
              marginTop:"20px",
              padding:"12px 25px",
              fontSize:"16px",
              borderRadius:"6px",
              border:"none",
              cursor:"pointer",
              background:"#00bcd4",
              color:"white"
            }}
          >
            Start Career Prediction
          </button>
        </Link>

      </div>

    </div>

  )
}