import React, { useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const AuthContext = React.createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState('');
  const [token, setToken] = useState(localStorage.getItem("token") || ""); //token state from localStorage or empty string
  const [apiMessage, setApiMessage] = useState("Success!");
  
  const login = async (newUser) => {
    try {
      const response = await axios.post(
        `${API_URL}/auth/login`,
        newUser,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      setToken(response.data.token);
      setUser(response.data.user);
      localStorage.setItem("token", response.data.token); //sets to local storage so that the token will survive page reloads or tab close. 
      //when app starts back up, the context will grab it with const [token, setToken] = useState(localStorage.getItem("token") || "")
      console.log(response.data);
    } catch (err) {
      alert(err.response.data.message);
    }
  };

  const getUser = async () => { 
    try {
        if (!token) return; //no token -> do nothing
      const response = await axios(
        `${API_URL}/auth/me`,
        {
          headers: { "Authorization": `Bearer ${token}` },
        }
      );
    //   console.log(response.data);
      setUser(response.data.user); //stores returned user object in state
      
    } catch (err) {
      alert(err.response.data.message);
    }
  };

  //clears auths state and removes token from local storage
  const logout = () => { 
    setUser(null); 
    setToken("");
    localStorage.removeItem("token");

    delete axios.defaults.headers.common["Authorization"];
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        token,
        setToken,
        apiMessage,
        setApiMessage,
        getUser,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };