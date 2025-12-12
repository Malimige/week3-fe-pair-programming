import React from "react";
import PageLinks from "./PageLinks";
import SocialLinks from "./SocialLinks";

const Navbar = ({ showLinks }) => {
  return (
    <nav className="navbar">
      <PageLinks 
        parentClass={showLinks ? "nav-links show-links" : "nav-links"} 
        itemClass="nav-link" 
      />
      <SocialLinks parentClass="nav-icons" itemClass="nav-icon" />
    </nav>
  );
};

export default Navbar;
