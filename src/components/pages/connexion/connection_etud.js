import './styles.css';
import logo from '../../../pictures/logo.jpg';
import etude from '../../../pictures/icone/etude.svg'
import BACK from "./back";
import { useNavigate } from "react-router-dom";
const CONNEXION_ETUD = () => {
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
                    <img src={etude} alt="etude" />
                    <h4>Connexion Étudiant</h4>
                    <p>Saisissez vos identifiants pour accéder au panneau</p>
                    <p>d'etudiant</p>
                </div>
                <div className="ligne-form">
                    <p>Identifiant n°</p>
                    <input type="text" placeholder="Entrez votre adresse e-mail" required disabled /> 
                    <p>Mot de passe</p>  
                    <input type="password" placeholder="Entrez votre mot de passe" required disabled />
                </div>
                <button type="submit" onClick={() => navigate('/etud')}>Se connecter</button>
            </form>
            <BACK />
        </div>
    );
};

export default CONNEXION_ETUD;
