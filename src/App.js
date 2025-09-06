import Home from './components/pages/home/home';
import CONNEXION_ADMIN from './components/pages/connexion/connexion_admin';
import CONNEXION_ETUD from './components/pages/connexion/connection_etud';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ADMIN from './components/pages/admin/admin';
import ETUD from './components/pages/etud/etud';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/connexion_admin" element={<CONNEXION_ADMIN />} />
          <Route path="/connexion_etud" element={<CONNEXION_ETUD />} />
          <Route path="/admin" element={<ADMIN />} />
          <Route path="/etud" element={<ETUD />} />       
        </Routes>    
      </div>
    </Router>
    
  );
}

export default App;
