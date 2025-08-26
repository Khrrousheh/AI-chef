import chef from "./../../public/logo-b.png"
import "./NavBar.css"

export default function NavBar(){
    return (
        <nav className="nav-with-logo">
            <img src={chef} alt="chef logo"/>
            <h2>Chef claude </h2>
        </nav>
    );
}