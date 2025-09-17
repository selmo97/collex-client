import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import NavBar from "./components/Navbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Collections from "./pages/Collections";
import AddBag from "./pages/AddBag";
import SingleBag from "./pages/SingleBag";
import { AuthContext } from "./context/AuthContext";
import { useContext } from "react";

function App() {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  return (
    <>
      {location.pathname !== "/login" && <NavBar />}

      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        {/*render < Login /> when logged out and navigate to dashboard if already logged in*/}
        <Route
          path="/login"
          element={user ? <Navigate to="/dashboard" /> : <Login />}
        />
        <Route
          path="/dashboard"
          element={user ? <Dashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/collections"
          element={user ? <Collections /> : <Navigate to="/login" />}
        />
        <Route
          path="/singleBag"
          element={user ? <SingleBag /> : <Navigate to="/login" />}
        />
        <Route
          path="/addBag"
          element={user ? <AddBag /> : <Navigate to="/login" />}
        />
      </Routes>
    </>
  );
}

export default App;
