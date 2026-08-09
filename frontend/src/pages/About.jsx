import { useNavigate } from 'react-router-dom';
import "../css/quiz.css";
import "../css/account.css";

function About() {
  const navigate = useNavigate();
  return (
    <div className="page-container">
      <button
    className="back-btn"
    onClick={() => navigate(-1)}
>
    <ion-icon name="arrow-back-outline"></ion-icon>
</button>
      <h1>About</h1>

      <p>
  Welcome to <strong>Anime Quiz</strong>, a place where anime fans can put
  their knowledge to the test. Whether you're a casual viewer or a dedicated
  otaku, this quiz is designed to challenge your memory of popular anime
  series, characters, and unforgettable moments.
</p>

<p>
  Explore exciting questions, compete with your friends, and discover how much
  you really know about the anime world. Every quiz is an opportunity to learn,
  have fun, and celebrate your passion for anime.
</p>

<p>
  This project was developed using <strong>React</strong>,
  <strong> Spring Boot</strong>, and <strong> MySQL</strong> as a full-stack
  web application with secure authentication and Google Sign-In support.
</p>
    </div>
  );
}

export default About;