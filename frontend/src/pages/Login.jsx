import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/account.css";
import background from "../assets/background.png";
import { registerUser, loginUser } from "../services/authService";
import { Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);
  const [isRegister, setIsRegister] = useState(false);

  const [loginData, setLoginData] = useState({username: "", password: "",
  });
  const [registerData, setRegisterData] = useState({username: "", email: "", password: "",
});

const handleLogin = async (e) => {e.preventDefault();
  try {
    const response = await loginUser(loginData);
    console.log(response.data);
    localStorage.setItem("user", JSON.stringify(response.data));
    navigate("/quiz");
  } catch (error) {
    alert(error.response?.data?.message || "Invalid Username or Password!");
    console.log(error);
  }
};

const handleRegister = async (e) => {e.preventDefault();
  try {
    const response = await registerUser(registerData);
    alert("Registration Successful!");
    console.log(response.data);
    setRegisterData({username: "", email: "", password: "",
    });
    setIsRegister(false);
  } catch (error) {
    alert(
      error.response?.data?.message ||
      "Registration Failed!"
    );
    console.log(error);
  }
};
  return (
    <div style={{ backgroundImage: `url(${background})`, backgroundSize: "cover", backgroundPosition: "center", minHeight: "100vh", }}>
      <header>
        <h2 className="logo">Quiz</h2>

        <nav className="navigation">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>

          <button className="btnLogin-popup" onClick={() => {setShowPopup(true); setIsRegister(true); }}>
            Sign Up
          </button>
        </nav>
      </header>

    {!showPopup && (
      <div className="center-login">
        <button className="btnCenterLogin" onClick={() => {setShowPopup(true); setIsRegister(false); }}>
          Login
        </button>
      </div>
    )}

      <div className={`wrapper ${ showPopup ? "active-popup" : "" } ${isRegister ? "active" : ""}`}>
        <span className="icon-close" onClick={() => setShowPopup(false)}>
          <ion-icon name="close"></ion-icon>
        </span>
        <div className="form-box login">
  <h2>Login</h2>

  <form onSubmit={handleLogin}>

    <div className="input-box">
      <span className="icon">
        <ion-icon name="mail"></ion-icon>
      </span>

      <input type="text" placeholder=" " value={loginData.username} onChange={(e) => setLoginData({...loginData,username: e.target.value, })} required/>
      <label>Username or Email</label>
    </div>

    <div className="input-box">
      <span className="icon">
        <ion-icon name="lock-closed"></ion-icon>
      </span>

      <input type="password" placeholder=" " value={loginData.password} onChange={(e) => setLoginData({...loginData, password: e.target.value, })} required/>
      <label>Password</label>
    </div>

    <div className="remember-forget">
      <label>
        <input type="checkbox" />
        Remember me
      </label>
      <a href="#">Forgot Password?</a>
    </div>

    <button type="submit" className="btn">
      Login
    </button>
<button
    type="button"
    className="btn google-btn"
    onClick={() => {
        window.location.href =
            "http://localhost:8081/oauth2/authorization/google";
    }}
>
    Continue With Google
</button>
    <div className="login-register">
      <p>
        Don't have an account?
        <a href="#" onClick={(e) => {e.preventDefault(); setIsRegister(true); }}>
          {" "}Register
        </a>
      </p>
    </div>
  </form>
</div>

        <div className="form-box register">
  <h2>Registration</h2>

  <form onSubmit={handleRegister}>

    <div className="input-box">
      <span className="icon">
        <ion-icon name="person"></ion-icon>
      </span>

      <input type="text" placeholder=" " value={registerData.username} onChange={(e) => setRegisterData({ ...registerData, username: e.target.value, })} required/>
      <label>Username</label>
    </div>

    <div className="input-box">
      <span className="icon">
        <ion-icon name="mail"></ion-icon>
      </span>

      <input type="email" placeholder=" " value={registerData.email} onChange={(e) => setRegisterData({...registerData, email: e.target.value, })} required/>
      <label>Email</label>
    </div>

    <div className="input-box">
      <span className="icon">
        <ion-icon name="lock-closed"></ion-icon>
      </span>

      <input type="password" placeholder=" " value={registerData.password} onChange={(e) => setRegisterData({...registerData, password: e.target.value, })} required/>
      <label>Password</label>
        </div>

          <div className="remember-forget">
            <label>
            <input type="checkbox" required />
            I agree to the Terms & Conditions
            </label>
          </div>

            <button type="submit" className="btn">
              Register
            </button>

            <div className="login-register">
              <p>
                Already have an account?
                <a href="#" onClick={(e) => {e.preventDefault(); setIsRegister(false); }}>
                  {" "}Login
                </a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;