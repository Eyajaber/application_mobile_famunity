import React from "react";
import "./LoginForm.css";
const SignUpForm = () => {
  return (
    <div className="wrapper">
      <from action="">
        <h1>Sign up</h1>
        <div className="input-box">
          <input type="text" placeholder="Email" required />
        </div>
        <div className="input-box">
          <input type="text" placeholder="Username" required />
        </div>
        <div className="input-box">
          <input type="password" placeholder="Password" required />
        </div>
        <div className="input-box">
          <input type="password" placeholder="Repeat Password" required />
        </div>
        <div className="remember-forgot">
          <label>
            <input type="checkbox" />
            Remember me
          </label>
        </div>
        <button type="submit">Sign up</button>
        <div className="register-link">
          <p>
            Already have an account? <a href="/Login">Login</a>
          </p>
        </div>
      </from>
    </div>
  );
};

export default SignUpForm;
