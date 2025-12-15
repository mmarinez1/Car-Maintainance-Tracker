/** @format */

import axios from "axios";

const baseUrl = "http://localhost:5000";

// Create an Axios instance
const api = axios.create({
  baseURL: baseUrl,
});

// Add a request interceptor to automatically attach the token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ---------------------- API functions ----------------------

// Registration
export const registration = async (payload) => {
  try {
    const res = await api.post("/registerUser", payload);
    const { token } = res.data;
    if (token) localStorage.setItem("token", token);
    return res;
  } catch (e) {
    console.log(e.response?.data || e);
  }
};

// Login
export const login = async (payload) => {
  try {
    const res = await api.post("/login", payload);
    const { token } = res.data;
    if (token) localStorage.setItem("token", token);
    return res;
  } catch (e) {
    console.log(e.response?.data || e);
  }
};

// Get Cars
export const Cars = async () => {
  try {
    const res = await api.get("/cars");
    console.log(res.data)
    return res.data;
  } catch (e) {
    console.log(e.response?.data || e);
  }
};

// Add Car
export const AddCar = async (payload) => {
  try {
    const res = await api.post("/addCar", payload);
    return res;
  } catch (e) {
    console.log(e.response?.data || e);
  }
};

// Update Car
export const UpdateCar = async (payload) => {
  try {
    const res = await api.put("/updateCar", payload);
    return res;
  } catch (e) {
    console.log(e.response?.data || e);
  }
};

export const UpdateMechanic = async (payload) =>{
  try {
    const res = await api.put("/updateMech", payload)
    console.log(res)
    return res
  }
  catch(e){ console.log(e.response?.data || e);}
}

export const DeleteMechanic = async (payload) => {
  try {
    const res = await api.delete("/deleteMech", {data:payload})
    console.log(res)
    const { token } = res.data;
    if (token) localStorage.setItem("token", token);
  }
  catch (e) {
    console.log(e.response?.data || e);
  }
}

//Delete car
export const DeleteCar = async (payload) => {
  try {
    console.log(payload)
    const res = await api.delete("/deleteCar", { data: payload });
    console.log(res)
  } catch (e) {
    console.log(e.response?.data || e);
  }
};

// Get all Mechanics
export const Mechs = async () => {
  try {
    const res = await api.get("/allMechs");
    return res.data;
  } catch (e) {
    console.log(e.response?.data || e);
  }
};

export const getUserMech = async ()=> {
  try{
    const res = await api.get("/UserMech")
    return res
  }
  catch (e) {
    console.log(e.response?.data || e);
  }
}

export const AddMechanic = async (payload) => {
  try {
    const res = await api.post("/AddMech", payload);
    const { token } = res.data;
    if (token) localStorage.setItem("token", token);
    console.log(res.status)
    return res;
  } catch (e) {
    console.log(e.response?.data || e);
  }
};

export const FindRole = async () => {
  try{
    const res = await api.get("/UserRole")
    console.log(res)
    return res.data
  }catch (e) {
    console.log(e.response?.data || e);
  }
}

// Get Favorite Mechanics
export const getFavMechs = async () => {
  try {
    const res = await api.get("/FavoriteMechs");
    return res;
  } catch (e) {
    console.log(e.response?.data || e);
  }
};

export const updateFavMechs = async (payload) => { 
  try {
    const res = await api.put("/UpdateFavoriteMechs", payload)
    return res;
  }
  catch (e) {
    console.log(e.response?.data || e);
  }
}

// Share To Mechanic
export const ShareToMech = async (payload) => {
  try {
    console.log(payload)
    const res = await api.put("/ShareTOMech", payload);
    return res;
  } catch (e) {
    console.log(e.response?.data || e);
  }
};

export const getSharedVehicles = async () => {
  try {
    const res = await api.get("/getSharedVehicles");
    return res.data;       
  } catch (e) {
    console.log(e.response?.data || e);
    return [];            
  }
};

export const userInfo = async () => {
  try {
    const res = await api.get("/UserInfo")
    return res
  } catch (e) {
    console.log(e.response?.data || e);
  }
}
export const SaveUser = async (payload) => {
  try {
    const res = await api.put("/UpdateUser", payload)
    return res
  } catch (e) {
    console.log(e.response?.data || e);
  }
}
