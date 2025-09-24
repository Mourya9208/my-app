import React, { useState } from "react";
import { FaGoogle, FaUser } from "react-icons/fa";

export default function SignIn({ onSignIn }) {
  const [username, setUsername] = useState("");

  const handleGoogleSignIn = () => {
    alert("Google Sign-In clicked 🚀");
    if (onSignIn) onSignIn("google");
  };

  const handleUsernameSignIn = () => {
    if (username.trim() === "") {
      alert("Please enter a username");
      return;
    }
    if (onSignIn) onSignIn(username);
  };

  return (
    <div className="signin-container">
      <div className="signin-card">
        <h2>Welcome Back 👋</h2>
        <p>Sign in to continue exploring internships</p>

        {/* Google Sign In */}
        <button className="signin-btn google" onClick={handleGoogleSignIn}>
          <FaGoogle style={{ marginRight: "8px" }} /> Sign in with Google
        </button>

        {/* Divider */}
        <div className="divider">or</div>

        {/* Username Sign In */}
        <div className="username-login">
          <FaUser className="icon" />
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <button className="signin-btn user" onClick={handleUsernameSignIn}>
          Continue
        </button>
      </div>
    </div>
  );
}
