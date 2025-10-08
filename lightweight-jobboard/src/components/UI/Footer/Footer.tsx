import React from "react";
import "./Footer.css";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        © {new Date().getFullYear()} Admin Portal. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
