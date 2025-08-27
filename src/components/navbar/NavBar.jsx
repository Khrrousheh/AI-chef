import chef from "../../assets/logo-b.png";
import "./NavBar.css";

export default function NavBar() {
  return (
    <nav className="nav-with-logo">
      <img src={chef} alt="Chef Claude's Logo" />
      <h2>Chef Claude</h2>
    </nav>
  );
}
