import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Auth.css";

function Register() {
  return (
    <div className="authPage">
      <Navbar />

      <div className="authContainer">
        <div className="authVisual">
          <div className="authGlow"></div>

          <p className="authTag">JOIN SIPZONE</p>

          <h1>
            Create your
            <br />
            <span>SipZone Account.</span>
          </h1>

          <p>
            Join SipZone and enjoy a smooth ordering experience for your
            favourite drinks.
          </p>
        </div>

        <div className="authCard">
          <p className="formTag">REGISTER</p>

          <h2>Create Account</h2>

          <form>
            <div className="authInputGroup">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your name" />
            </div>

            <div className="authInputGroup">
              <label>Email Address</label>
              <input type="email" placeholder="Enter your email" />
            </div>

            <div className="authInputGroup">
              <label>Password</label>
              <input type="password" placeholder="Create password" />
            </div>

            <div className="authInputGroup">
              <label>Confirm Password</label>
              <input type="password" placeholder="Confirm password" />
            </div>

            <button className="authSubmitBtn" type="submit">
              Create Account
            </button>
          </form>

          <p className="authSwitch">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;