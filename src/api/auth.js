import { Link } from "react-router-dom";
import api from "./axios";

export const login = async (email, password, setMessage) => {
    try {

        const res = await api.post("/login", { email, password });
         
        if (res.data?.access_token) {
          localStorage.setItem("token", res.data.access_token);
          location.href = "/dashboard";
        }  else {
          
            setMessage(res);
        }
    } catch( error) {
        console.log(error)
        // setMessage('Invalid Credetials')
      
    }
  
};

export const register = async(name, email, password, setMessage, setShowLoginMessage) => {
  try {
      console.log('in')
      const res = await api.post("/register", { name, email, password });
      console.log(res);
      if (res?.data) {
        if (res.data.status) {
          setShowLoginMessage(true);
          setMessage('');
        } else {
          const message = Object.values(res.data)
          .flat();
          
          setMessage(message);

        }
      }

      return res;
       
         
  } catch (error) {
    const status = error.response?.status;
    console.log('stat', status)
    if (status === 422) {
      const errors = error.response.data;
      
      const message = Object.values(errors).flat();
      setMessage(message);
    } else if (status === 401) {
      setMessage("Invalid credentials");
    } else {
      setMessage("Something went wrong");
    }
  }
};

export const getMe = async () => {
  return api.get("/me");
};

export const logout = async () => {
  await api.post("/logout");
  localStorage.removeItem("token");
};
