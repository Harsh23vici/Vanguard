import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation() as { state?: { from?: string } };

  const handleSubmit = async () => {
    if (!email || !password) {
      setError("Enter your email and password.");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 500));
    const ok = login(email);
    setSubmitting(false);
    if (ok) {
      navigate(location.state?.from ?? "/dashboard");
    } else {
      setError("No account found for that email on this device — create one instead.");
    }
  };

  const inputClass =
    "w-full border border-white/15 bg-transparent px-4 py-3 font-inter text-sm text-white placeholder:text-white/25 focus:border-white/50 focus:outline-none";

  return (
    <div className="flex min-h-screen items-center justify-center px-6 pt-28 pb-16">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="font-podium text-3xl uppercase tracking-tight text-white sm:text-4xl">Log In</h1>
          <p className="mt-2 font-inter text-sm text-white/45">Welcome back to the circuit.</p>
        </div>

        <div className="space-y-5 border border-white/10 bg-white/[0.02] p-6 sm:p-8">
          <div>
            <label className="mb-2 block font-inter text-xs uppercase tracking-widest text-white/50">Email</label>
            <input
              className={inputClass}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="mb-2 block font-inter text-xs uppercase tracking-widest text-white/50">Password</label>
            <input
              className={inputClass}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder="••••••••"
            />
          </div>

          {error && <p className="font-inter text-xs text-red-400">{error}</p>}

          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 bg-white px-6 py-3 font-inter text-xs uppercase tracking-widest text-black transition-colors hover:bg-white/85 disabled:opacity-60"
          >
            {submitting ? "Logging in..." : "Log In"} <ArrowRight size={14} />
          </button>
        </div>

        <p className="mt-6 text-center font-inter text-sm text-white/40">
          Don't have an account?{" "}
          <Link to="/signup" className="text-white underline underline-offset-4">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
