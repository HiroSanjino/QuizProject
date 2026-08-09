import { useNavigate } from 'react-router-dom';
import "../css/quiz.css";
import "../css/account.css";

function Services() {
  const navigate = useNavigate();
  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ion-icon name="arrow-back-outline"></ion-icon>
      </button>

      <h1>Services</h1>

      <ul>
        <li>🎌 Anime Character Recognition Quizzes</li>
        <li>📺 Questions from Popular Anime Series</li>
        <li>🏆 Instant Score and Performance Tracking</li>
        <li>🔐 Secure Login with Email or Google Account</li>
        <li>⚡ Fast and Responsive User Experience</li>
        <li>🌟 A Fun Challenge for Every Anime Fan and Otaku</li>
      </ul>

    </div>
  );
}

export default Services;