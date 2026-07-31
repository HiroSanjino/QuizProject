import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/quiz.css";
import questions from "../data/questions";
import background from "../assets/background.png";

function Quiz() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const [showGuide, setShowGuide] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [progress, setProgress] = useState(0);
  const currentQuestion = questions[questionIndex];

  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [user, navigate]);
  const handleLogout = () => {
  setShowProfile(false);
  localStorage.removeItem("user");
  navigate("/");
};

useEffect(() => {
  if (!showResult) return;

  const target = Math.round((score / questions.length) * 100);

  let value = 0;

  const timer = setInterval(() => {
    value++;

    setProgress(value);

    if (value >= target) {
      clearInterval(timer);
    }
  }, 20);

  return () => clearInterval(timer);
}, [showResult, score]);

const handleStart = () => {
  setShowProfile(false);
  setShowGuide(true);
};

const handleExitGuide = () => {
  setShowGuide(false);
  setShowQuiz(false);
};

const handleContinue = () => {
  setShowProfile(false);
  setShowGuide(false);
  setShowResult(false);
  setShowQuiz(true);
};

const handleNext = () => {
  if (questionIndex < questions.length - 1) {
    if (selectedAnswer === currentQuestion.answer) {
      setScore((prev) => prev + 1);
    }

    setQuestionIndex(questionIndex + 1);
    setSelectedAnswer(null);
  } else {
    const finalScore =
      selectedAnswer === currentQuestion.answer ? score + 1 : score;

    setScore(finalScore);

    setShowQuiz(false);
    setShowResult(true);
  }
};

  return (
    <>
  <div
  className={`main ${showGuide || showQuiz || showResult ? "active" : ""}`}
  style={{ backgroundImage: `url(${background})` }}
>
    <header className="header">
      <a href="#" className="logo">
        Quiz
      </a>

      <div className="header-right">
        <nav className="navbar">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Contact</a>
        </nav>

        <div className={`profile ${showProfile ? "active" : ""}`}>
          <button
  className="profile-btn"
  onClick={() => setShowProfile(!showProfile)}
>
            <span className="profile-avatar">
              {user?.username?.charAt(0).toUpperCase()}
            </span>
          </button>

          <div className="profile-menu">
            <div className="user-info">
              <h3>{user?.username}</h3>
              <p>{user?.email}</p>
            </div>

            <button
  id="logoutBtn"
  onClick={handleLogout}
>
  Logout
</button>
          </div>
        </div>
      </div>
    </header>
    <div className="container">
    <section
    className={`home ${
        showQuiz || showResult ? "hide" : ""
    }`}
>
    <div className="home-content">

      <h1>Welcome to Quiz</h1>

      <p>
        Test your knowledge!
      </p>

      <button
        className="start-btn"
  onClick={handleStart}
      >
        Start Quiz
      </button>

    </div>
  </section>

</div>
  </div>
<div className={`popup-info ${showGuide ? "active" : ""}`}>

  <h2>Quiz Guide</h2>

  <ol className="info-list">
    <li>Read each question carefully.</li>
    <li>Choose only one answer.</li>
    <li>Do not skip questions.</li>
    <li>Check your score at the end.</li>
    <li>Have fun!</li>
  </ol>

  <div className="btn-group">

    <button
  className="info-btn exit-btn"
  onClick={handleExitGuide}
>
  Exit Quiz
</button>

    <button className="info-btn continue-btn"
  onClick={handleContinue}>
      Continue
    </button>

  </div>
  </div>
  <section
  className={`quiz-section ${
    showQuiz || showResult ? "active" : ""
  }`}
>
    <div
  className={`quiz-box ${
  showQuiz && !showResult ? "active" : ""
}`}
>

        <h1>Quiz App</h1>

        <div className="quiz-header">
          <span>Quiz Game</span>

          <span className="header-score">
            Score: {score} / {questions.length}
          </span>
        </div>

        <h2 className="question-text">
          {currentQuestion.question}
        </h2>

        <div className="option-list">
          {currentQuestion.options.map((option, index) => (
            <div
              key={index}
              className={`option ${
                option === currentQuestion.answer && selectedAnswer
                  ? "correct"
                  : selectedAnswer === option &&
                    option !== currentQuestion.answer
                  ? "wrong"
                  : ""
              }`}
              onClick={() => {
                if (selectedAnswer) return;
                setSelectedAnswer(option);
              }}
            >
              {option}
            </div>
          ))}
        </div>

        <div className="quiz-footer">

          <span className="question-total">
            {questionIndex + 1} of {questions.length} Questions
          </span>

          <button
            className={`next-btn ${selectedAnswer ? "active" : ""}`}
            onClick={handleNext}
            disabled={!selectedAnswer}
          >
            Next
          </button>

        </div>

      </div>
    <div
  className={`result-box ${showResult ? "active" : ""}`}
>

        <h2>Quiz Result</h2>

        <div className="percentage-container">

          <div
            className="circular-progress"
            style={{
              background: `conic-gradient(
    #4A7FCF ${progress * 3.6}deg,
    rgba(255,255,255,.12) 0deg
)`,
            }}
          >
            <span className="progress-value">
              {progress}%
            </span>
          </div>

          <span className="score-text">
            Your Score {score} out of {questions.length}
          </span>

        </div>

        <div className="buttons">

          <button
            className="tryAgain-btn"
            onClick={() => {
    setQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setProgress(0);

    setShowResult(false);
    setShowQuiz(true);
}}
          >
            Try Again
          </button>

          <button
            className="goHome-btn"
            onClick={() => {
    setQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setProgress(0);

    setShowResult(false);
    setShowQuiz(false);
    setShowGuide(false);
}}
          >
            Go Home
          </button>
        </div>
      </div>
  </section>
  </>
);
}
export default Quiz;