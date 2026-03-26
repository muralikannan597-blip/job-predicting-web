// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://127.0.0.1:8000"
// });

// export const predictJob = (data) => API.post("/predict/", data);



// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://127.0.0.1:8000"
// });

// export const registerUser = (data) => API.post("/auth/register", data);

// export const loginUser = (data) => API.post("/auth/login", data);

// export const predictJob = (data) => API.post("/predict/", data);

// export const getHistory = () => API.get("/predict/history");










import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000"
});


// attach token automatically
API.interceptors.request.use((req)=>{

  const token = localStorage.getItem("token");

  if(token){
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});


// Register
export const registerUser = (data)=>{
  return API.post("/auth/register",data);
}


// Login
export const loginUser = (data)=>{
  return API.post("/auth/login",data);
}


// Predict
export const predictJob = (data)=>{
  return API.post("/predict/",data);
}


// History
export const getHistory = ()=>{
  return API.get("/predict/history");
}

export default API;