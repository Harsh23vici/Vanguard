import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Settings as SettingsIcon, User, ChevronDown } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export const NAV_LINKS = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/discover", label: "Discover" },
  { to: "/strategies", label: "Strategies" },
  { to: "/tournaments", label: "Tournaments" },
];

export const MORE_LINKS = [
  { to: "/team-lab", label: "Team Lab" },
  { to: "/replay-lab", label: "Replay Lab" },
  { to: "/career", label: "Career" },
  { to: "/ai-scout", label: "AI Scout" },
  { to: "/highlights", label: "Highlights" },
];

export default function Navbar({ onOpenMenu }: { onOpenMenu: () => void }) {
  const location = useLocation();
  const { user } = useAuth();
  const [moreOpen, setMoreOpen] = useState(false);
  const isMoreActive = MORE_LINKS.some((l) => l.to === location.pathname);

  return (
    <header className="absolute top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-5 sm:px-10 lg:px-16 lg:py-7">
      <Link to="/" className="font-podium text-2xl font-bold uppercase tracking-wider text-white sm:text-3xl">
        VANGUARD
      </Link>

      {user && (
        <nav className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`font-inter text-sm uppercase tracking-widest transition-colors ${
                location.pathname === link.to ? "text-white" : "text-white/70 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="relative" onMouseEnter={() => setMoreOpen(true)} onMouseLeave={() => setMoreOpen(false)}>
            <button
              className={`flex items-center gap-1 font-inter text-sm uppercase tracking-widest transition-colors ${
                isMoreActive ? "text-white" : "text-white/70 hover:text-white"
              }`}
            >
              More <ChevronDown size={13} className={`transition-transform ${moreOpen ? "rotate-180" : ""}`} />
            </button>
            {moreOpen && (
              <div className="absolute left-0 top-full w-44 border border-white/15 bg-black/95 py-1 backdrop-blur">
                {MORE_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`block px-4 py-2.5 font-inter text-xs uppercase tracking-widest transition-colors ${
                      location.pathname === link.to ? "text-white" : "text-white/60 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>
      )}

      <div className="hidden items-center gap-3 md:flex">
        {user ? (
          <>
            <Link
              to="/settings"
              aria-label="Settings"
              className={`flex h-10 w-10 items-center justify-center border transition-colors ${
                location.pathname === "/settings"
                  ? "border-white/60 text-white"
                  : "border-white/30 text-white/70 hover:border-white/60 hover:text-white"
              }`}
            >
              <SettingsIcon className="h-4 w-4" />
            </Link>
            <Link
              to="/profile"
              className={`flex items-center gap-2 border px-5 py-2.5 font-inter text-xs uppercase tracking-widest transition-colors ${
                location.pathname === "/profile"
                  ? "border-white/60 bg-white/10 text-white"
                  : "border-white/30 text-white hover:border-white/60 hover:bg-white/10"
              }`}
            >
              {user.avatar ? (
                <img src={user.avatar} alt="" className="h-5 w-5 rounded-full object-cover" />
              ) : (
                <User className="h-4 w-4" />
              )}
              {user.displayName}
            </Link>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="font-inter text-xs uppercase tracking-widest text-white/70 hover:text-white"
            >
              Log In
            </Link>
            <Link
              to="/signup"
              className="border border-white/30 px-6 py-3 font-inter text-xs uppercase tracking-widest text-white transition-colors hover:border-white/60 hover:bg-white/10"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>

      <button aria-label="Open menu" onClick={onOpenMenu} className="flex flex-col items-end space-y-1.5 md:hidden">
        <div className="h-0.5 w-6 bg-white" />
        <div className="h-0.5 w-6 bg-white" />
        <div className="h-0.5 w-4 bg-white" />
      </button>
    </header>
  );
}
