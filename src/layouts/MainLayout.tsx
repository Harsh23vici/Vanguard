import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import MobileMenu from "../components/MobileMenu";
import BackgroundEffects from "../components/BackgroundEffects";
import FloatingParticles from "../components/FloatingParticles";
import CustomCursor from "../components/CustomCursor";
import PageTransition from "../components/PageTransition";
import FloatingAssistant from "../components/FloatingAssistant";
import useSmoothScroll from "../hooks/useSmoothScroll";
import { useAuth } from "../context/AuthContext";

export default function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  useSmoothScroll();

  return (
    <div className="relative min-h-screen text-white">
      {}
      <BackgroundEffects />
      <FloatingParticles />
      <CustomCursor />

      <div className="relative z-10">
        <Navbar onOpenMenu={() => setMenuOpen(true)} />
        <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>

        {user && <FloatingAssistant />}
      </div>
    </div>
  );
}
