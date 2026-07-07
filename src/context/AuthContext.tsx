import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type GamingProfile = {
  username: string;
  email: string;
  primaryGame: string;
  rank: string;
  role: string;
  region: string;
  displayName: string;
  avatar: string | null; // data URL, or null for default badge
  createdAt: string;
};

type AuthContextValue = {
  user: GamingProfile | null;
  signup: (profile: GamingProfile) => void;
  login: (email: string) => boolean;
  logout: () => void;
  updateProfile: (patch: Partial<GamingProfile>) => void;
};

const STORAGE_KEY = "vanguard:auth:user";
const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<GamingProfile | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      // ignore corrupt storage
    }
  }, []);

  const persist = (u: GamingProfile | null) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
  };

  const signup = (profile: GamingProfile) => persist(profile);

  const login = (email: string) => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const saved: GamingProfile = JSON.parse(raw);
      if (saved.email.toLowerCase() === email.toLowerCase()) {
        setUser(saved);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const logout = () => persist(null);

  const updateProfile = (patch: Partial<GamingProfile>) => {
    if (!user) return;
    persist({ ...user, ...patch });
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}
