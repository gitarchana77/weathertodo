import { useStore } from "../Store";
import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { toast } from "react-toastify";
export default function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const user = useStore((state) => state.user);
    const login = useStore((state) => state.login);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!username || !password) {
            toast.error("Enter all the fields");
            return;
        }
        const ok = login(username, password);
        if (ok) navigate(location.state?.from || "/dashboard", { replace: true });
    };

    return (
        <div className="signup">
            {!user && (
                <form onSubmit={handleSubmit}>
                    <span className="eyebrow">WELCOME BACK</span><h1>Let’s get going.</h1>
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <br />
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <br />
                    <button type="submit">Login</button>
                    <p>New here? <Link to="/signup">Create an account</Link></p>
                </form>
            )}

            {user && <p>Currently logged in as: {user}</p>}
        </div>
    );
}
