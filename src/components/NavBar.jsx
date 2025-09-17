import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function NavBar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <nav>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/collections">Collections</Link>
        <Link to="/addBag">Add Bag</Link>

        <div>
          {!user && (
            <>
              <Link to="/login">Login</Link>
            </>
          )}
          {user && (
            <>
             <Link to="/login"></Link>Selena's Collex
             <button onClick={handleLogout}>Log out</button>
            </>
          )}
        </div>
      </nav>
    </>
  );
}

export default NavBar;
