import { Link } from "react-router-dom";
import "./Welcome.css";

export default function Welcome() {
  return (
    <div className="welcome-container">
      <h1 className="welcome-title">ДОБРО ПОЖАЛОВАТЬ!</h1>
      <p className="welcome-subtitle">...</p>
      <Link to="/content" className="welcome-button">
        Начать
      </Link>
    </div>
  );
}
