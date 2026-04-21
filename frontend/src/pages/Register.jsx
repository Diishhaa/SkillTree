import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import DialogBox from "../components/DialogBox.jsx";
import PixelButton from "../components/PixelButton.jsx";
import { register } from "../utils/api.js";
import { setToken } from "../utils/auth.js";

export default function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const response = await register(email, password);
      setToken(response.access_token);
      localStorage.setItem("user_id", String(response.user_id));
      localStorage.setItem("token_email", email);
      localStorage.setItem("user_xp", "0");
      localStorage.setItem("user_level", "1");
      localStorage.removeItem("onboarding_done");
      navigate("/onboarding");
    } catch (requestError) {
      setError(requestError.message || "Unable to register.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell centered">
      <div className="auth-panel pixel-panel stack-lg">
        <div className="stack-md">
          <h1 className="pixel-title">🌳 SKILL TREE</h1>
          <p className="pixel-subtitle">REGISTER</p>
        </div>

        {error ? <DialogBox message={error} type="error" /> : null}

        <form className="form-stack" onSubmit={handleSubmit}>
          <label className="stack-md">
            <span className="label-text">EMAIL</span>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </label>

          <label className="stack-md">
            <span className="label-text">PASSWORD</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>

          <label className="stack-md">
            <span className="label-text">CONFIRM PASSWORD</span>
            <input
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />
          </label>

          <PixelButton type="submit" disabled={loading}>
            {loading ? "CREATING..." : "CREATE ACCOUNT"}
          </PixelButton>
        </form>

        <Link to="/login">ALREADY A PLAYER? LOGIN</Link>
      </div>
    </div>
  );
}
