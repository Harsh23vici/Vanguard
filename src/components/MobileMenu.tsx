import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const APP_LINKS = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/discover", label: "Discover" },
  { to: "/strategies", label: "Strategies" },
  { to: "/tournaments", label: "Tournaments" },
  { to: "/team-lab", label: "Team Lab" },
  { to: "/replay-lab", label: "Replay Lab" },
  { to: "/career", label: "Career" },
  { to: "/ai-scout", label: "AI Scout" },
  { to: "/highlights", label: "Highlights" },
  { to: "/profile", label: "Profile" },
  { to: "/settings", label: "Settings" },
];

const GUEST_LINKS = [
  { to: "/signup", label: "Sign Up" },
  { to: "/login", label: "Log In" },
];

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { user } = useAuth();
  const links = user ? APP_LINKS : GUEST_LINKS;

  return (
    <div
      className={`fixed inset-0 z-50 bg-black/95 backdrop-blur-sm transition-all duration-500 md:hidden ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div className="flex items-center justify-between px-6 py-5">
        <span className="font-podium text-2xl font-bold uppercase tracking-wider text-white">VANGUARD</span>
        <button aria-label="Close menu" onClick={onClose}>
          <X className="h-7 w-7 text-white" />
        </button>
      </div>

      <div className="flex h-[calc(100%-88px)] flex-col items-center justify-center gap-5 overflow-y-auto">
        {links.map((link, i) => (
          <Link
            key={link.to}
            to={link.to}
            onClick={onClose}
            style={{
              transitionDelay: `${i * 80 + 100}ms`,
              opacity: open ? 1 : 0,
              transform: open ? "translateY(0)" : "translateY(20px)",
            }}
            className="font-podium text-3xl uppercase text-white transition-all duration-500 sm:text-4xl"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
