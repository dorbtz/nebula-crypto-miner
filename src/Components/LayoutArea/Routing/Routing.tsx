import { Navigate, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import "./Routing.css";

// Eager Loading (Lightweight pages - load immediately)
import { About } from "../../About/About";
import { Page404 } from "../../Page404/Page404";
import { Academy } from "../../../Academy/Academy"; // Kept your original path
import { Leaderboard } from "../../../Components/Leaderboard/Leaderboard"; // Import Leaderboard

// Lazy Loading (Heavy components - load only when needed)
// This makes the initial site load much faster!
const GameDashboard = lazy(() => 
    import("../../GameDashboard/GameDashboard").then(module => ({ default: module.GameDashboard }))
);

// Loading Component (Shows momentarily while game bundle is fetching)
const LoadingScreen = () => (
    <div className="loading-screen">
        <span className="blink">INITIALIZING NEBULA OS...</span>
    </div>
);

export function Routing() {
    return (
        <div className="Routing">
            <Suspense fallback={<LoadingScreen />}>
                <Routes>
                    {/* Default Redirect */}
                    <Route path="/" element={<Navigate to="/dashboard" />} />
                    
                    {/* The Heavy Game Component (Lazy Loaded) */}
                    <Route path="/dashboard" element={<GameDashboard />} />
                    
                    {/* Static Pages */}
                    <Route path="/about" element={<About />} />
                    <Route path="/academy" element={<Academy />} />

                    <Route path="/leaderboard" element={<Leaderboard />} />
                    
                    {/* 404 Fallback */}
                    <Route path="*" element={<Page404 />} />
                </Routes>
            </Suspense>
        </div>
    );
}