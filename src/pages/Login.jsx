import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      const storedUsers = localStorage.getItem("users");
      const users = storedUsers ? JSON.parse(storedUsers) : [];
      const existingUser = users.find(
        (user) => user.email === email && user.password === password
      );

      if (!existingUser) {
        setError("Invalid email or password, or account does not exist.");
        return;
      }

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("currentUserEmail", email);
    } catch {
      setError("Unable to access saved accounts on this device.");
      return;
    }

    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-neutral-900/80 border border-neutral-800 rounded-xl p-8 shadow-2xl">
        <h1 className="text-3xl font-bold text-white mb-6 text-center">
          <span className="text-netflixRed">My</span>Flix
        </h1>
        <h2 className="text-xl font-semibold text-white mb-4 text-center">
          Sign in
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-neutral-300 mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md bg-neutral-800 border border-neutral-700 text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-netflixRed focus:border-netflixRed"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-neutral-300 mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md bg-neutral-800 border border-neutral-700 text-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-netflixRed focus:border-netflixRed"
              placeholder="Enter your password"
            />
          </div>
          {error && (
            <p className="text-sm text-red-400 bg-red-950/40 border border-red-900 rounded-md px-3 py-2">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="w-full bg-netflixRed hover:bg-red-700 text-white font-semibold py-2.5 rounded-md transition-colors duration-200"
          >
            Login
          </button>
        </form>
        <div className="mt-4 text-center text-sm text-neutral-300">
          <span>New to MyFlix? </span>
          <button
            type="button"
            onClick={() => navigate("/register")}
            className="text-netflixRed hover:underline font-semibold"
          >
            Create an account
          </button>
        </div>
      </div>
    </div>
  );
}

