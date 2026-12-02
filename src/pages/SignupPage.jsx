import { useStore } from "../Store";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify"; // ✅ import toast

export default function SignupPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const user = useStore((state) => state.user);
  const signup = useStore((state) => state.signup);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !password) {
      toast.error("Enter all the fields");
      return;
    }

    if (password.length < 6) {
      toast.error("Password length should be greater than 6");
      return;
    }

    const ok = signup({ username: username.trim(), password });
    if (ok) navigate("/login"); // after signup go to login page
  };

  return (
    <div className="signup">
      {!user && (
        <form onSubmit={handleSubmit}>
          <span className="eyebrow">A FRESH START</span><h1>Make it yours.</h1>
          <label htmlFor="username">Choose a username</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <br />
          <label htmlFor="password">Create a password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <br />
          <button type="submit">Sign up</button>
          <p>Already have an account? <Link to="/login">Log in</Link></p>
        </form>
      )}
    </div>
  );
}
