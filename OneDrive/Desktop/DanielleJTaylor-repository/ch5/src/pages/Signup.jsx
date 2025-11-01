import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { signup } from "../api/users.js";

export function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const signupMutation = useMutation({
    mutationFn: () => signup({ username, password }),
    onSuccess: () => navigate("/login"),
    onError: () => alert("Failed to sign up!"),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    signupMutation.mutate();
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark text-light">
        <div className="card p-3" style={{ width: "20rem" }}>
        <h3 className="text-center text-primary mb-3">Treasure Trove</h3>

        <h5 className="text-center mb-3">Sign Up</h5>

        <form onSubmit={handleSubmit}>
            <div className="mb-3">
            <label htmlFor="username" className="form-label">
                Username
            </label>
            <input
                type="text"
                id="username"
                className="form-control"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
            />
            </div>

            <div className="mb-3">
            <label htmlFor="password" className="form-label">
                Password
            </label>
            <input
                type="password"
                id="password"
                className="form-control"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            </div>

            <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={!username || !password || signupMutation.isPending}
            >
            {signupMutation.isPending ? "Signing up..." : "Sign Up"}
            </button>
        </form>

        <div className="text-center mt-3">
            <p className="mb-1">Already registered?</p>
            <Link to="/login" className="btn btn-outline-secondary w-100">
            Log In
            </Link>
        </div>

        <div className="text-center mt-3">
            <Link to="/" className="text-decoration-none small text-muted">
            ← Back to main
            </Link>
        </div>
        </div>
    </div>
  );
}
