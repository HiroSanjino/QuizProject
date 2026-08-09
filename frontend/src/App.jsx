import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Quiz from "./pages/Quiz";
import QuizHistory from "./pages/QuizHistory";
import OAuthSuccess from "./pages/OAuthSuccess";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/quiz-history" element={<QuizHistory />}/>
        <Route path="/oauth-success" element={<OAuthSuccess />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;