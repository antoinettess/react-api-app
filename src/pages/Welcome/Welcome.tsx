import { useNavigate } from "react-router-dom";
import "./Welcome.css";

export default function Welcome() {
  const navigate = useNavigate();

  const navigateToContent = () => {
    navigate("/content");
  };

  return (
    <div className="welcome-container">
      <h1 className="welcome-title">ДОБРО ПОЖАЛОВАТЬ!</h1>
      <p className="welcome-subtitle">
        Исследуй пользователей, посты и комментарии
      </p>
      <button className="welcome-button" onClick={navigateToContent}>
        Начать
      </button>
    </div>
  );
}
