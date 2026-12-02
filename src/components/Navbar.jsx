import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { MyContext } from "../MyContext";
import { useStore } from "../Store";

export default function Navbar() {
  const { darkmode, setdarkmode } = useContext(MyContext);
  const user = useStore((state) => state.user);

  const handleDarkMode = () => {
    setdarkmode(!darkmode);
  };

  return (
    <div className="main-nav">

    
    <nav className="navbar">
      <NavLink to="/" className="brand">
        <span className="brand-mark">w</span> weather<span style={{color:"#83a174"}}>todo</span>
      </NavLink>

      {!user && (
        <>
          <NavLink to="/login" className={({ isActive }) => (isActive ? "active-link" : "")}>
            Login
          </NavLink>
          <NavLink to="/signup" className={({ isActive }) => `signup-link ${isActive ? "active-link" : ""}`}>
            Sign Up
          </NavLink>
        </>
      )}

      <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active-link" : "")}>
        Dashboard
      </NavLink>

      <button onClick={handleDarkMode} className="darkmode-btn">
        {darkmode ? "Light Mode" : "Dark Mode"}
      </button>
    </nav>
    </div>
  );
}
