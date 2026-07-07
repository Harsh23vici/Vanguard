import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Upload, Check } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { gameOptions, rankOptions, roleOptions, regionOptions } from "../lib/mockData";

const STEPS = ["Account Details", "Gaming Profile", "Optional"];

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <label className="mb-2 block font-inter text-xs uppercase tracking-widest text-white/50">{children}</label>;
}

const inputClass =
  "w-full border border-white/15 bg-transparent px-4 py-3 font-inter text-sm text-white placeholder:text-white/25 focus:border-white/50 focus:outline-none";

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [primaryGame, setPrimaryGame] = useState(gameOptions[0]);
  const [rank, setRank] = useState(rankOptions[0]);
  const [role, setRole] = useState(roleOptions[0]);
  const [region, setRegion] = useState(regionOptions[0]);

  const [avatar, setAvatar] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setAvatar(reader.result as string);
    reader.readAsDataURL(file);
  };

  const goNext = () => {
    setError("");
    if (step === 1) {
      if (!username.trim() || !email.trim() || !password || !confirmPassword) {
        setError("Please fill in every field.");
        return;
      }
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        setError("Enter a valid email address.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords don't match.");
        return;
      }
    }
    setStep((s) => Math.min(s + 1, 3));
  };

  const goBack = () => {
    setError("");
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleCreateAccount = async () => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    signup({
      username,
      email,
      primaryGame,
      rank,
      role,
      region,
      displayName: displayName.trim() || username,
      avatar,
      createdAt: new Date().toISOString(),
    });
    setSubmitting(false);
    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6 pt-28 pb-16">
      <div className="w-full max-w-lg">
        <div className="mb-8 text-center">
          <h1 className="font-podium text-3xl uppercase tracking-tight text-white sm:text-4xl">
            Create Account
          </h1>
          <p className="mt-2 font-inter text-sm text-white/45">Join the circuit in three quick steps.</p>
        </div>

        {/* progress indicator */}
        <div className="mb-10 flex items-center gap-2">
          {STEPS.map((label, i) => {
            const n = i + 1;
            const active = n === step;
            const done = n < step;
            return (
              <div key={label} className="flex flex-1 items-center gap-2">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center border font-inter text-xs transition-colors ${
                    done ? "border-white bg-white text-black" : active ? "border-white text-white" : "border-white/20 text-white/30"
                  }`}
                >
                  {done ? <Check size={14} /> : n}
                </div>
                <span className={`hidden font-inter text-xs uppercase tracking-wider sm:block ${active || done ? "text-white/70" : "text-white/25"}`}>
                  {label}
                </span>
                {n < 3 && <div className={`h-px flex-1 ${done ? "bg-white/50" : "bg-white/10"}`} />}
              </div>
            );
          })}
        </div>

        <div className="border border-white/10 bg-white/[0.02] p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <div>
                  <FieldLabel>Username</FieldLabel>
                  <input className={inputClass} value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Vexen" />
                </div>
                <div>
                  <FieldLabel>Email</FieldLabel>
                  <input className={inputClass} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                </div>
                <div>
                  <FieldLabel>Password</FieldLabel>
                  <input className={inputClass} type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
                </div>
                <div>
                  <FieldLabel>Confirm Password</FieldLabel>
                  <input className={inputClass} type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="••••••••" />
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <div>
                  <FieldLabel>Primary Game</FieldLabel>
                  <select className={inputClass} value={primaryGame} onChange={(e) => setPrimaryGame(e.target.value)}>
                    {gameOptions.map((g) => (
                      <option key={g} value={g} className="bg-black">
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <FieldLabel>Current Rank</FieldLabel>
                  <select className={inputClass} value={rank} onChange={(e) => setRank(e.target.value)}>
                    {rankOptions.map((r) => (
                      <option key={r} value={r} className="bg-black">
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <FieldLabel>Preferred Role</FieldLabel>
                  <select className={inputClass} value={role} onChange={(e) => setRole(e.target.value)}>
                    {roleOptions.map((r) => (
                      <option key={r} value={r} className="bg-black">
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <FieldLabel>Region / Server</FieldLabel>
                  <select className={inputClass} value={region} onChange={(e) => setRegion(e.target.value)}>
                    {regionOptions.map((r) => (
                      <option key={r} value={r} className="bg-black">
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <div>
                  <FieldLabel>Profile Picture</FieldLabel>
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center overflow-hidden border border-white/20 bg-white/[0.03]">
                      {avatar ? (
                        <img src={avatar} alt="avatar preview" className="h-full w-full object-cover" />
                      ) : (
                        <span className="font-podium text-lg text-white/30">{(displayName || username || "?")[0]?.toUpperCase()}</span>
                      )}
                    </div>
                    <label className="flex cursor-pointer items-center gap-2 border border-white/20 px-4 py-2 font-inter text-xs uppercase tracking-widest text-white/70 transition-colors hover:border-white/50 hover:text-white">
                      <Upload size={14} /> Upload
                      <input type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
                    </label>
                  </div>
                </div>
                <div>
                  <FieldLabel>Display Name (optional)</FieldLabel>
                  <input
                    className={inputClass}
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder={username || "Defaults to your username"}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {error && <p className="mt-4 font-inter text-xs text-red-400">{error}</p>}

          <div className="mt-8 flex items-center justify-between">
            {step > 1 ? (
              <button
                onClick={goBack}
                className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/50 hover:text-white"
              >
                <ArrowLeft size={14} /> Back
              </button>
            ) : (
              <span />
            )}

            {step < 3 ? (
              <button
                onClick={goNext}
                className="flex items-center gap-2 bg-white px-6 py-3 font-inter text-xs uppercase tracking-widest text-black transition-colors hover:bg-white/85"
              >
                Continue <ArrowRight size={14} />
              </button>
            ) : (
              <button
                onClick={handleCreateAccount}
                disabled={submitting}
                className="flex items-center gap-2 bg-white px-6 py-3 font-inter text-xs uppercase tracking-widest text-black transition-colors hover:bg-white/85 disabled:opacity-60"
              >
                {submitting ? "Creating..." : "Create Account"} <ArrowRight size={14} />
              </button>
            )}
          </div>
        </div>

        <p className="mt-6 text-center font-inter text-sm text-white/40">
          Already have an account?{" "}
          <Link to="/login" className="text-white underline underline-offset-4">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
