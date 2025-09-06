import React from "react";
import "./header.css";
import logo from '../pictures/logo.jpg';

const Header = () => {
    const[isOpen, setIsOpen] = React.useState(false);
    return (

          <div className={`header ${isOpen ? "is-open" : ""}`}>
            <div className="logo">
                <img src={logo} alt="İlim Yayma Cemiyeti" />
            </div>
            <nav className="nav">
                <a href="#services">Services</a>
                <a href="#propos">À propos</a>
                <a href="#contact">Contact</a>
            </nav>
            <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>☰</div>
        </div>    
    );
};

export default Header; 