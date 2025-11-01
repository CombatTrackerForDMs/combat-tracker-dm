import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../api/users.js";
import { useAuth } from "../contexts/AuthContexts.jsx";

export function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [, setToken] = useAuth();

  const loginMutation = useMutation({
    mutationFn: () => login({ username, password }),
    onSuccess: (data) => {
      setToken(data.token);
      navigate("/");
    },
    onError: () => alert("Failed to login!"),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    loginMutation.mutate();
  };

return (
  <div className="d-flex justify-content-center align-items-center vh-100 bg-dark text-light">
    <div className="card p-3" style={{ width: "20rem" }}>
      <h3 className="text-center text-primary mb-3">Treasure Trove</h3>

      <h5 className="text-center mb-3">Login</h5>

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
          disabled={!username || !password || loginMutation.isPending}
        >
          {loginMutation.isPending ? "Logging in..." : "Log In"}
        </button>
      </form>

      <div className="text-center mt-3">
        <p className="mb-1">No account?</p>
        <Link to="/signup" className="btn btn-outline-secondary w-100">
          Sign Up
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
