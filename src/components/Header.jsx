import React, { useState } from "react";
import logo from "../assets/images/logo.svg";
import Navbar from "./Navbar";

const Header = () => {
  const [showLinks, setShowLinks] = useState(false);

  return (
    <header className="header">
      <div className="nav-center">
        <div className="nav-header">
          <img src={logo} className="nav-logo" alt="backroads" />
          <button
            type="button"
            className="nav-toggle"
            onClick={() => setShowLinks(!showLinks)}
          >
            <i className="fas fa-bars"></i>
          </button>
        </div>
        <Navbar showLinks={showLinks} />
      </div>
    </header>
  );
};

export default Header;
