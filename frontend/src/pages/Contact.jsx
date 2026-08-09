import { useNavigate } from 'react-router-dom';
import "../css/quiz.css";
import "../css/account.css";

function Contact() {
  const navigate = useNavigate();
  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ion-icon name="arrow-back-outline"></ion-icon>
      </button>

      <h1>Contact</h1>

      <p>
        We'd love to hear from fellow anime fans! If you have suggestions for new
        quiz questions, anime series to include, or feedback about the application,
        feel free to contact us.
      </p>

      <p><strong>Developer:</strong> Oudom Sear</p>

      <p><strong>Email:</strong> oudomsear@gmail.com</p>

      <p>
        <strong>GitHub:</strong>{" "}
        <a href="https://github.com/HiroSanjino" target="_blank" rel="noreferrer">
          github.com/HiroSanjino
        </a>
      </p>

      <p>
        Thank you for visiting Anime Quiz. Keep watching, keep learning, and enjoy
        the world of anime!
      </p>
    </div>
  );
}

export default Contact;