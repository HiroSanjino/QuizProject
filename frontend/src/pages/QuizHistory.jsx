import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import "../css/quiz-history.css";

function QuizHistory() {
  const navigate = useNavigate();

  // Get logged-in user once when component initializes
  const [user] = useState(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      return null;
    }

    try {
      return JSON.parse(storedUser);
    } catch (err) {
      console.error("Invalid user data:", err);
      return null;
    }
  });

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(Boolean(user));

  const [error, setError] = useState(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      return "Please log in to view your quiz history.";
    }

    try {
      JSON.parse(storedUser);
      return "";
    } catch {
      return "Your login session is invalid.";
    }
  });

  useEffect(() => {
    if (!user) {
      return;
    }

    const fetchResults = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/results");

        console.log("Quiz history response:", response.data);

        const allResults = Array.isArray(response.data)
          ? response.data
          : [];

        setResults(allResults);
      } catch (err) {
        console.error("Failed to fetch quiz history:", err);

        if (err.response?.status === 401) {
          setError(
            "Your login session has expired. Please log in again."
          );
        } else {
          setError("Failed to load quiz history.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [user]);

  return (
    <div className="history-page">

      <div className="history-container">

        {/* =========================
            HEADER
        ========================= */}

        <div className="history-heading">
          <h1>Quiz History</h1>

          <p>
            Here you can see your previous anime quiz results.
          </p>
        </div>

        {/* =========================
            LOADING
        ========================= */}

        {loading && (
          <div className="history-message">

            <div className="loading-spinner"></div>

            <p>Loading quiz history...</p>

            <button
              className="back-quiz-button"
              onClick={() => navigate("/quiz")}
            >
              ← Back to Quiz
            </button>

          </div>
        )}

        {/* =========================
            ERROR
        ========================= */}

        {!loading && error && (
          <div className="history-message">

            <p className="history-error">
              {error}
            </p>

            <button
              className="back-quiz-button"
              onClick={() => navigate("/quiz")}
            >
              ← Back to Quiz
            </button>

          </div>
        )}

        {/* =========================
            HISTORY
        ========================= */}

        {!loading && !error && (
          <>
            {results.length === 0 ? (

              <div className="empty-history">

                <div className="empty-icon">
                  📝
                </div>

                <h2>No Quiz History</h2>

                <p>
                  You haven't completed any quizzes yet.
                </p>

                <button
                  className="start-history-button"
                  onClick={() => navigate("/quiz")}
                >
                  Start Quiz
                </button>

              </div>

            ) : (

              <div className="history-list">

                {results.map((result, index) => (

                  <div
                    className="history-card"
                    key={result.id ?? index}
                  >

                    <div className="history-card-top">

                      <div>

                        <span className="quiz-number">
                          Quiz #{index + 1}
                        </span>

                        <h2>
                          Anime Quiz
                        </h2>

                      </div>

                      <div className="history-percentage">
                        {result.percentage}%
                      </div>

                    </div>

                    <div className="history-divider"></div>

                    <div className="history-stats">

                      <div className="history-stat">

                        <span className="stat-label">
                          Score
                        </span>

                        <strong>
                          {result.score} /{" "}
                          {result.totalQuestions}
                        </strong>

                      </div>

                      <div className="history-stat">

                        <span className="stat-label">
                          Percentage
                        </span>

                        <strong>
                          {result.percentage}%
                        </strong>

                      </div>

                    </div>

                  </div>

                ))}

              </div>
            )}

            <button
              className="back-quiz-button"
              onClick={() => navigate("/quiz")}
            >
              ← Back to Quiz
            </button>
          </>
        )}

      </div>

    </div>
  );
}

export default QuizHistory;