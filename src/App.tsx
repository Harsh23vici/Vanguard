import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Discover from "./pages/Discover";
import Strategies from "./pages/Strategies";
import Tournaments from "./pages/Tournaments";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import TeamLab from "./pages/TeamLab";
import ReplayLab from "./pages/ReplayLab";
import Career from "./pages/Career";
import AIScout from "./pages/AIScout";
import Highlights from "./pages/Highlights";
import { ToastProvider } from "./context/ToastContext";
import { AuthProvider } from "./context/AuthContext";
import RequireAuth from "./components/RequireAuth";

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/login" element={<Login />} />
              <Route
                path="/dashboard"
                element={
                  <RequireAuth>
                    <Dashboard />
                  </RequireAuth>
                }
              />
              <Route
                path="/discover"
                element={
                  <RequireAuth>
                    <Discover />
                  </RequireAuth>
                }
              />
              <Route
                path="/strategies"
                element={
                  <RequireAuth>
                    <Strategies />
                  </RequireAuth>
                }
              />
              <Route
                path="/tournaments"
                element={
                  <RequireAuth>
                    <Tournaments />
                  </RequireAuth>
                }
              />
              <Route
                path="/profile"
                element={
                  <RequireAuth>
                    <Profile />
                  </RequireAuth>
                }
              />
              <Route
                path="/settings"
                element={
                  <RequireAuth>
                    <Settings />
                  </RequireAuth>
                }
              />
              <Route
                path="/team-lab"
                element={
                  <RequireAuth>
                    <TeamLab />
                  </RequireAuth>
                }
              />
              <Route
                path="/replay-lab"
                element={
                  <RequireAuth>
                    <ReplayLab />
                  </RequireAuth>
                }
              />
              <Route
                path="/career"
                element={
                  <RequireAuth>
                    <Career />
                  </RequireAuth>
                }
              />
              <Route
                path="/ai-scout"
                element={
                  <RequireAuth>
                    <AIScout />
                  </RequireAuth>
                }
              />
              <Route
                path="/highlights"
                element={
                  <RequireAuth>
                    <Highlights />
                  </RequireAuth>
                }
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
