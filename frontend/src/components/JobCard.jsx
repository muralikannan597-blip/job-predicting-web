export default function JobCard({ role, confidence }) {
  return (
    <div style={{
      border:"1px solid #ddd",
      padding:"20px",
      margin:"10px",
      borderRadius:"10px",
      width:"250px"
    }}>
      <h3>{role}</h3>
      <p>Confidence: {confidence}</p>
    </div>
  );
}