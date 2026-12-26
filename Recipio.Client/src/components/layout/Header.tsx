import "./Header.css"
import { Link } from 'react-router-dom';
import Logo from '../../assets/logo.png';

function Header({ onLogout }: { onLogout: () => void }){
    return(
        <header className="app-header">
            <Link to="/recipes">
                <img className="header-logo"  src={Logo} alt="Logo" />
            </Link>

            <div className="header-actions">
                <button>Notifications</button>
                <button onClick={onLogout}>Abmelden</button>
            </div>
        </header>
    )
}

export default Header;
