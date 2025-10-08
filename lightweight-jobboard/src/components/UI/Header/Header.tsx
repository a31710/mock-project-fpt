import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Header.css";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../../store/store";
import { logout } from "../../../features/auth/authSlice";


const Header: React.FC = () => {
  const { isAuthenticated, username } = useSelector(
    (state: RootState) => state.auth
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("token"); 
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          JobBoard Admin
        </Link>
        <nav className="nav">
          <NavLink to="/jobs" className="nav-link">
            Jobs
          </NavLink>

          {!isAuthenticated ? (
            <NavLink to="/login" className="nav-link right">
              Login
            </NavLink>
          ) : (
            <>
              <button onClick={handleLogout} className="logout">
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
