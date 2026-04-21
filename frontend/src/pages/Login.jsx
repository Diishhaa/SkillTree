import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import DialogBox from "../components/DialogBox.jsx";
import PixelButton from "../components/PixelButton.jsx";
import { login } from "../utils/api.js";
import { setToken } from "../utils/auth.js";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await login(email, password);
      setToken(response.access_token);
      localStorage.setItem("user_id", String(response.user_id));
      localStorage.setItem("token_email", email);
      if (!localStorage.getItem("user_level")) localStorage.setItem("user_level", "1");
      if (!localStorage.getItem("user_xp")) localStorage.setItem("user_xp", "0");

      if (!localStorage.getItem("onboarding_done")) {
        navigate("/onboarding");
      } else {
        navigate("/dashboard");
      }
    } catch (requestError) {
      setError(requestError.message || "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell centered">
      <div className="auth-panel pixel-panel stack-lg">
        <div className="stack-md">
          <h1 className="pixel-title">🌳 SKILL TREE</h1>
          <p className="pixel-subtitle">SIGN IN</p>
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

          <PixelButton type="submit" disabled={loading}>
            {loading ? "LOADING..." : "LOGIN"}
          </PixelButton>
          <PixelButton disabled variant="locked">
            CONTINUE WITH GOOGLE (COMING SOON)
          </PixelButton>
        </form>

        <Link to="/register">NEW PLAYER? REGISTER</Link>
      </div>
    </div>
  );
}
