import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/quiz.css";
import api from "../api/api";
import background from "../assets/background.png";

function Quiz() {
  const navigate = useNavigate();

  const userStorage = localStorage.getItem("user");
  const user = userStorage ? JSON.parse(userStorage) : null;

  // Quiz questions from API
  const [questions, setQuestions] = useState([]);

  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  // API loading/error
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // UI states
  const [showGuide, setShowGuide] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [progress, setProgress] = useState(0);

  const currentQuestion = questions[questionIndex];

  // ==========================================
  // CHECK LOGIN
  // ==========================================
  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [user, navigate]);

  // ==========================================
  // GET QUESTIONS FROM SPRING BOOT API
  // ==========================================
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/questions");

        // Convert API format to the format
        // your existing quiz uses
        const formattedQuestions = response.data.map((question) => ({
          question: question.question,
          options: [
            question.optionA,
            question.optionB,
            question.optionC,
            question.optionD,
          ],
          answer: question.correctAnswer,
        }));

        setQuestions(formattedQuestions);
      } catch (err) {
        console.error("Failed to fetch questions:", err);
        setError("Failed to load quiz questions.");
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchQuestions();
    }
  }, [userStorage]);

  // ==========================================
  // LOGOUT
  // ==========================================
  const handleLogout = () => {
    setShowProfile(false);
    localStorage.removeItem("user");
    navigate("/");
  };

  // ==========================================
  // RESULT PROGRESS ANIMATION
  // ==========================================
  useEffect(() => {
    if (!showResult || questions.length === 0) return;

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
  }, [showResult, score, questions.length]);

  // ==========================================
  // START QUIZ
  // ==========================================
  const handleStart = () => {
    setShowProfile(false);
    setShowGuide(true);
  };

  // ==========================================
  // EXIT QUIZ GUIDE
  // ==========================================
  const handleExitGuide = () => {
    setShowGuide(false);
    setShowQuiz(false);
  };

  // ==========================================
  // CONTINUE TO QUIZ
  // ==========================================
  const handleContinue = () => {
    setShowProfile(false);
    setShowGuide(false);
    setShowResult(false);
    setShowQuiz(true);
  };

  // ==========================================
  // SAVE QUIZ RESULT TO SPRING BOOT
  // ==========================================
  const saveQuizResult = async (finalScore) => {
    try {
      const totalQuestions = questions.length;

      const percentage = Math.round(
        (finalScore / totalQuestions) * 100
      );

      await api.post("/results", {
        username: user?.username,
        email: user?.email,
        score: finalScore,
        totalQuestions: totalQuestions,
        percentage: percentage,
      });

      console.log("Quiz result saved successfully.");
    } catch (err) {
      console.error("Failed to save quiz result:", err);
    }
  };

  // ==========================================
  // NEXT QUESTION
  // ==========================================
  const handleNext = async () => {
    if (!currentQuestion) return;

    if (questionIndex < questions.length - 1) {
      // Check current answer
      if (selectedAnswer === currentQuestion.answer) {
        setScore((prev) => prev + 1);
      }

      // Go to next question
      setQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      // Last question
      const finalScore =
        selectedAnswer === currentQuestion.answer
          ? score + 1
          : score;

      // Update React score
      setScore(finalScore);

      // Save result to Spring Boot + MySQL
      await saveQuizResult(finalScore);

      // Show result
      setShowQuiz(false);
      setShowResult(true);
    }
  };

  // ==========================================
  // RESULT PERCENTAGE
  // ==========================================
  const percentage =
    questions.length > 0
      ? Math.round((score / questions.length) * 100)
      : 0;

  let resultMessage;

  if (percentage === 100) {
    resultMessage =
      "🌟 You are a true Otaku! You know the anime world inside and out!";
  } else if (percentage >= 90) {
    resultMessage =
      "🔥 Anime Master! Only the biggest fans can score this high.";
  } else if (percentage >= 80) {
    resultMessage =
      "😎 Anime Expert! Your anime knowledge is impressive.";
  } else if (percentage >= 70) {
    resultMessage =
      "🎌 Dedicated Anime Fan! You've watched plenty of great series.";
  } else if (percentage >= 60) {
    resultMessage =
      "🍿 Casual Anime Viewer! You know the basics, but there's more to explore.";
  } else if (percentage >= 50) {
    resultMessage =
      "📺 Anime Beginner! Keep watching and you'll become an Otaku in no time.";
  } else if (percentage >= 40) {
    resultMessage =
      "🤔 You've just started your anime journey! Keep up the good work.";
  } else if (percentage >= 30) {
    resultMessage =
      "😅 Looks like you need more anime recommendations!";
  } else if (percentage >= 20) {
    resultMessage =
      "😂 Are you sure you've watched any anime?";
  } else {
    resultMessage =
      "💀 Maybe it's time to start watching anime!";
  }

  // ==========================================
  // LOADING SCREEN
  // ==========================================
  if (loading) {
    return (
      <div className="quiz-loading">
        <h2>Loading questions...</h2>
      </div>
    );
  }

  // ==========================================
  // ERROR SCREEN
  // ==========================================
  if (error) {
    return (
      <div className="quiz-loading">
        <h2>{error}</h2>

        <button onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  // ==========================================
  // NO QUESTIONS
  // ==========================================
  if (questions.length === 0) {
    return (
      <div className="quiz-loading">
        <h2>No questions available.</h2>
      </div>
    );
  }

  // ==========================================
  // MAIN UI
  // ==========================================
  return (
    <>
      {/* ======================================
          MAIN HOME SECTION
      ====================================== */}

      <div
        className={`main ${
          showGuide || showQuiz || showResult ? "active" : ""
        }`}
        style={{ backgroundImage: `url(${background})` }}
      >
        {/* HEADER */}

        <header className="header">
          <a href="#" className="logo">
            Quiz
          </a>

          <div className="header-right">
            <nav className="navbar">
  <Link to="/quiz">Home</Link>
  <Link to="/quiz-history">History</Link>
  <Link to="/about">About</Link>
  <Link to="/services">Services</Link>
  <Link to="/contact">Contact</Link>
</nav>

            {/* PROFILE */}

            <div
              className={`profile ${
                showProfile ? "active" : ""
              }`}
            >
              <button
                className="profile-btn"
                onClick={() =>
                  setShowProfile(!showProfile)
                }
              >
                <span className="profile-avatar">
                  {user?.username
                    ?.charAt(0)
                    .toUpperCase()}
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

        {/* HOME */}

        <div className="container">
          <section
            className={`home ${
              showQuiz || showResult ? "hide" : ""
            }`}
          >
            <div className="home-content">
              <h1>Welcome to Quiz</h1>

              <p>Test your knowledge!</p>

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

      {/* ======================================
          QUIZ GUIDE
      ====================================== */}

      <div
        className={`popup-info ${
          showGuide ? "active" : ""
        }`}
      >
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

          <button
            className="info-btn continue-btn"
            onClick={handleContinue}
          >
            Continue
          </button>
        </div>
      </div>

      {/* ======================================
          QUIZ SECTION
      ====================================== */}

      <section
        className={`quiz-section ${
          showQuiz || showResult ? "active" : ""
        }`}
      >
        {/* QUIZ BOX */}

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

          {/* OPTIONS */}

          <div className="option-list">
            {currentQuestion.options.map(
              (option, index) => (
                <div
                  key={index}
                  className={`option ${
                    option === currentQuestion.answer &&
                    selectedAnswer
                      ? "correct"
                      : selectedAnswer === option &&
                        option !==
                          currentQuestion.answer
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
              )
            )}
          </div>

          {/* QUIZ FOOTER */}

          <div className="quiz-footer">
            <span className="question-total">
              {questionIndex + 1} of{" "}
              {questions.length} Questions
            </span>

            <button
              className={`next-btn ${
                selectedAnswer ? "active" : ""
              }`}
              onClick={handleNext}
              disabled={!selectedAnswer}
            >
              Next
            </button>
          </div>
        </div>

        {/* ====================================
            RESULT BOX
        ==================================== */}

        <div
          className={`result-box ${
            showResult ? "active" : ""
          }`}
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
              Your Score {score} out of{" "}
              {questions.length}
            </span>

            <p className="result-message">
              {resultMessage}
            </p>
          </div>

          {/* RESULT BUTTONS */}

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