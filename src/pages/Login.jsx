import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!formData.email || !formData.password) {
      setMessage("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Login failed.");
        return;
      }

      // Save JWT token
      localStorage.setItem(
        "sipzone-token",
        data.token
      );

      // Save user details
      localStorage.setItem(
        "sipzone-user",
        JSON.stringify(data.user)
      );

      setMessage("Login successful!");

      setTimeout(() => {
        navigate("/");
      }, 700);
    } catch (error) {
      console.error("Login Error:", error);

      setMessage(
        "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="authPage">
      <Navbar />

      <div className="authContainer">
        <div className="authVisual">
          <div className="authGlow"></div>

          <p className="authTag">
            WELCOME BACK
          </p>

          <h1>
            Sign in to your
            <br />
            <span>SipZone Account.</span>
          </h1>

          <p>
            Order your favourite coffee, juices and smoothies faster with
            your personal SipZone account.
          </p>
        </div>

        <div className="authCard">
          <p className="formTag">
            LOGIN
          </p>

          <h2>Welcome Back</h2>

          <form onSubmit={handleSubmit}>
            <div className="authInputGroup">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
            </div>

            <div className="authInputGroup">
              <label>Password</label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
              />
            </div>

            <div className="authOptions">
              <label>
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#">
                Forgot Password?
              </a>
            </div>

            {message && (
              <p className="authMessage">
                {message}
              </p>
            )}

            <button
              className="authSubmitBtn"
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Logging in..."
                : "Login"}
            </button>
          </form>

          <p className="authSwitch">
            Don't have an account?
            <Link to="/register">
              {" "}Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;