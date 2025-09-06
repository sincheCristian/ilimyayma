import React from "react";
import "./admin.css";
import etude from "../../../pictures/icone/etude.svg"
import home from "../../../pictures/icone/home.svg"
import admin from "../../../pictures/admin_.jpg"
import parametre from "../../../pictures/icone/parametre.svg"

const ADMIN = () => {
     return (
    <div className="sidebar">
      
      <div className="sidebar-header">
        <img src={admin} className="admin-image" alt="Admin" />
        <h4>Admin Dashboard</h4>
        <p>Welcome, Admin!</p>
      </div>
      <div className="sidebar-tirette"></div>
      <div className="sidebar-menu">
        <h3>Raccourcis</h3>
        <div className="sidebar-menu-content">
          <div className="images">
            <img src={etude} alt="Etude" />
            <p>Etudes</p>
          </div>
          <div className="images">
            <img src={home} alt="Home" />
            <p>Accueil</p>
          </div>
        </div>
      </div>


      <div className="sidebar-tirette-2"></div>
      <div className="sidebar-footer">
        <div className="footer-content">
          <img src={parametre} className="footer-image" alt="Admin" />
          <div className="footer-item">
            <h5>Administrateur</h5>
            <p>●En ligne</p>
          </div>
        </div>
        <button className="logout-button">Déconnexion</button>
      </div>  














    </div>
  );
}

export default ADMIN;
