import { Link } from "react-router-dom";
import "../styles/App.css";

function Header() {
return(
<header className="header">
<Link to="/" className="header _brand">
CountryPeek
</Link>

<nav className="header nav">
<Link to="/">Home</Link>
<Link to="/favourites">Favourites</Link>
</nav>
</header>
);
}
export default Header;