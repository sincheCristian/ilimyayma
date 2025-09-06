import React from "react";
import logohome from '../../../pictures/logohome.jpg';
import Header from '../../header';
import './home.css';
import { useNavigate } from "react-router-dom";
import FOOTER from '../../footer';


import wifi from '../../../pictures/icone/wifi.svg';
import securite from '../../../pictures/icone/securite.svg';
import restaurant from '../../../pictures/icone/restaurant.svg';
import parking from '../../../pictures/icone/parking.svg';
import time from '../../../pictures/icone/time.svg';
import etude from '../../../pictures/icone/etude.svg';
import checked from '../../../pictures/icone/checked.svg';
import erdo from '../../../pictures/erdo.jpg';
import birlik from '../../../pictures/birlik.jpg';
import adresse from '../../../pictures/icone/adresse.svg';
import telephone from '../../../pictures/icone/telephone.svg';
import email from '../../../pictures/icone/email.svg';

const Home = () => {
    const navigate = useNavigate();
    return (      
        <div className="home">
            <Header />
            {/*Premiere partie*/}
            <div className="home-content" id="home">
                <div className="text-section">
                    <h5>Yeni nesil yurt yönetimi</h5>
                    <h2>Bienvenue sur </h2>
                    <h1>İlim Yayma Cemiyeti</h1>
                    <p>En modern üniversite yurt yönetim platformu</p> 
                    <p>Ve sezgisel. Öğrenci yurdunuzu yönetmeyi basitleştirin</p> 
                    <p>ileri düzey araçlarımız.</p>  
                    <div className="button-section">
                        <button className="admin-button" onClick={() => navigate('/connexion_admin')}>Espace Administration  <span className="arrow">→</span></button>
                        <button className="etud-button" onClick={() => navigate('/connexion_etud')}>Se Connecter  <span className="arrow">→</span></button>
                    </div>
                    <div className="stats-section">
                        <div className="stat-item">
                            <h1>180</h1>
                            <p>Chambres</p>
                        </div>
                        <div className="stat-item">
                            <h1>156</h1>
                            <p>Residents</p>
                        </div>
                        <div className="stat-item">
                            <h1>98%</h1>
                            <p>Satisfaction</p>
                        </div>
                    </div>
        
                </div>
                <div className="image-section">
                    <img src={logohome} alt="Description" />
                </div>
            </div> 
            {/*Deuxieme partie*/}
            <div className="services-section" id="services">
                <div className="services-item">
                   <h2>Services et Équipements</h2>
                   <p>Découvrez tous les services disponibles dans notre résidence étudiante moderne</p>
                </div>

                <div className="services-list">
                    <div className="item">
                        <img src={wifi} className="service-icon" alt="WiFi" />
                    <h5>WiFi Haut Débit</h5>
                    <p>Connexion internet fibre optique dans toutes les chambres</p>
                    </div>
                    <div className="item">
                    <img src={securite} className="service-icon" alt="Sécurité" />
                    <h5>Sécurité 24/7</h5>
                    <p>Surveillance continue et contrôle d'accès par badge électronique</p>
                    </div>
                    <div className="item">
                        <img src={restaurant} className="service-icon" alt="Restaurant" />
                    <h5>Restaurant</h5>
                    <p>Service de restauration avec menus variés et équilibrés</p>
                    </div>
                </div>
                <div className="services-list" id="propos">
                     <div className="item">
                        <img src={parking} className="service-icon" alt="Parking" />
                    <h5>Parking</h5>
                    <p>Places de stationnement sécurisées pour les résidents</p>
                    </div>
                    <div className="item">
                        <img src={etude} className="service-icon" alt="Espaces d'Étude" />
                    <h5>Espaces d'Étude</h5>
                    <p>Salles d'étude calmes et bibliothèque pour vos révisions</p>
                    </div>
                    <div className="item">
                       <img src={time} className="service-icon" alt="Support 24/7" />
                    <h5>Support 24/7</h5>
                    <p>Équipe de maintenance et support disponible en permanence</p>
                    </div>
                </div>
                
            </div>

            {/*Troisieme partie*/}
            <div className="testimonial-section" >
                <div className="testimonial-item">
                    <h2>Un environnement d'excellence</h2>
                    <h2>pour vos études</h2>  
                    <p>DormiSys n'est pas qu'une simple résidence étudiante. C'est un</p> 
                    <p>écosystème complet pensé pour favoriser votre épanouissement</p>
                    <p>personnel et académique.</p>

                    <div className="testimonial-infos">
                        <div className="testimonial-info-item">
                            <div className="testimonial-text">
                                <img src={checked} alt="Checked Icon" />
                                <h3>gestion intelligeante</h3>
                            </div>
                            <p>Plateforme numérique pour toutes vos démarches</p>
                        </div>
                        <div className="testimonial-info-item">
                            <div className="testimonial-text">
                                <img src={checked} alt="Checked Icon" />
                                <h3>Communauté active</h3>
                            </div>
                            <p>Événements et activités pour créer des liens</p>
                        </div>
                        <div className="testimonial-info-item">
                            <div className="testimonial-text">
                                <img src={checked} alt="Checked Icon" />
                                <h3>Localisation privilégiée</h3>
                            </div>
                            <p>À proximité du campus et des commodités</p>
                        </div>
                    </div>
                </div>
                <div className="testimonial-picture">
                    <div className="overlay-left">
                        <img src={erdo} alt="Erdoğan" />
                        <div className="overlay-text">
                            <h5>4.9/5</h5>
                            <p>"Bon environnement pour étudier"</p>
                            <p>- Sinche, L3 Informatique</p>
                        </div>
                    </div>
                    <div className="overlay-right">
                        <img src={birlik} alt="Birlik" />
                        <div className="overlay-text">
                            <h5>4.8/5</h5>
                            <p>"Ambiance conviviale et services top"</p>
                            <p>- Thomas, M1 Commerce</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="contact-section" id="contact">
                <h2>Contactez-nous</h2>
                <p>Une question ? Notre équipe est là pour vous aider</p>
                <div className="contact-form">
                    <div className="detail-form">
                        <img src={email} alt="Icone" />
                        <h4>Email</h4>
                        <p>Votre adresse email</p>
                        <p>Reponse sous 24h</p>
                    </div>
                    <div className="detail-form">
                        <img src={adresse} alt="Icone" />
                        <h4>Adresse</h4>
                        <p>123 Avenue de l'Université</p>
                        <p>75013 Paris, France</p>
                    </div>
                    <div className="detail-form">
                        <img src={telephone} alt="Icone" />
                        <h4>Téléphone</h4>
                        <p>+90 550 158 33 68</p>
                        <p>Lun-Ven: 8h-18h</p>
                    </div>
                </div>
            
            </div>
             <FOOTER />
        </div>
       
    );
};
export default Home;
        