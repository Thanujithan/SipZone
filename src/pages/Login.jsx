import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Auth.css";

function Login() {
  return (
    <div className="authPage">
      <Navbar />

      <div className="authContainer">
        <div className="authVisual">
          <div className="authGlow"></div>

          <p className="authTag">WELCOME BACK</p>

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
          <p className="formTag">LOGIN</p>

          <h2>Welcome Back</h2>

          <form>
            <div className="authInputGroup">
              <label>Email Address</label>
              <input type="email" placeholder="Enter your email" />
            </div>

            <div className="authInputGroup">
              <label>Password</label>
              <input type="password" placeholder="Enter your password" />
            </div>

            <div className="authOptions">
              <label>
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#">Forgot Password?</a>
            </div>

            <button className="authSubmitBtn" type="submit">
              Login
            </button>
          </form>

          <p className="authSwitch">
            Don't have an account?
            <Link to="/register"> Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;