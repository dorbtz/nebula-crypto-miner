import { NavLink } from "react-router-dom";
import "./Menu.css";

export function Menu() {
    return (
        <div className="Menu glass-sidebar">
            <nav className="nav-container">
                
                <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>
                    <div className="nav-content">
                        <span className="nav-icon">◈</span>
                        <span className="nav-text">MISSION CONTROL</span>
                    </div>
                    <div className="hover-ship-indicator"></div>
                </NavLink>

                {/* NEW LEADERBOARD LINK */}
                <NavLink to="/leaderboard" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>
                    <div className="nav-content">
                        <span className="nav-icon">🏆</span>
                        <span className="nav-text">HALL OF FAME</span>
                    </div>
                    <div className="hover-ship-indicator"></div>
                </NavLink>

                <NavLink to="/academy" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>
                    <div className="nav-content">
                        <span className="nav-icon">🎓</span>
                        <span className="nav-text">CRYPTO ACADEMY</span>
                    </div>
                    <div className="hover-ship-indicator"></div>
                </NavLink>

                <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>
                    <div className="nav-content">
                        <span className="nav-icon">ℹ</span>
                        <span className="nav-text">SYSTEM INTEL</span>
                    </div>
                    <div className="hover-ship-indicator"></div>
                </NavLink>

            </nav>
        </div>
    );
}