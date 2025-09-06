import './styles.css';

import logo from '../../../pictures/logo.jpg';
import Securite from '../../../pictures/icone/securite.svg'
import BACK from "./back";

import { useNavigate } from "react-router-dom";
const CONNEXION_ADMIN = () => {
   const navigate = useNavigate();
    return (
        <div className="connexion">
            <div className="header-connexion">
                <img src={logo} alt="Logo" />
                <h4>İLİM YAYMA CEMİYETİ</h4>
                <p>YÖNETİCİ GİRİŞİ</p>
            </div>
            <form className="form-connexion">
                <div className="alert-form">
                    <img src={Securite} alt="Sécurité" />
                    <h4>Connexion Administrateur</h4>
                    <p>Saisissez vos identifiants pour accéder au panneau</p>
                    <p>d'administration</p>
                </div>
                <div className="ligne-form">
                    <p>Adresse e-mail</p>
                    <input type="text" placeholder="Entrez votre adresse e-mail" required disabled/> 
                    <p>Mot de passe</p>  
                    <input type="password" placeholder="Entrez votre mot de passe" required  disabled/>
                </div>
                <button type="submit" onClick={() => navigate('/admin')}>Se connecter</button>
            </form>
            <BACK />
        </div>
    );
};

export default CONNEXION_ADMIN;
