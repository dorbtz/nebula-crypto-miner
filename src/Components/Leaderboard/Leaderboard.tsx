import { useEffect, useState } from "react";
import { getLeaderboard, GameData } from "../../Services/firestoreService";
import "./Leaderboard.css";

export function Leaderboard() {
    const [leaders, setLeaders] = useState<GameData[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch leaderboard data on component mount
        const fetchData = async () => {
            const data = await getLeaderboard();
            setLeaders(data);
            setLoading(false);
        };
        fetchData();
    }, []);

    // Helper to render medals for top 3
    const getRankBadge = (index: number) => {
        if (index === 0) return "🥇";
        if (index === 1) return "🥈";
        if (index === 2) return "🥉";
        return `#${index + 1}`;
    };

    return (
        <div className="Leaderboard">
            <div className="leaderboard-container glass-panel">
                <div className="lb-header">
                    <h2>GALACTIC HALL OF FAME</h2>
                    <p>Top Commanders of the Nebula Sector</p>
                </div>

                {loading ? (
                    <div className="loading-spinner">SCANNING DATABASE...</div>
                ) : (
                    <div className="leaders-list">
                        <div className="list-header">
                            <span>RANK</span>
                            <span>COMMANDER</span>
                            <span>LEVEL</span>
                            <span className="mobile-hide">NET WORTH</span>
                        </div>
                        
                        {leaders.length === 0 && <div className="no-data">No data found in sector.</div>}

                        {leaders.map((player, index) => (
                            <div key={index} className={`leader-row rank-${index + 1}`}>
                                <div className="col-rank">{getRankBadge(index)}</div>
                                <div className="col-player">
                                    <img 
                                        // Use saved photo OR generate a robot avatar based on username
                                        src={player.photoURL || `https://api.dicebear.com/9.x/bottts-neutral/svg?seed=${player.username}`} 
                                        alt="avatar" 
                                        className="player-avatar" 
                                    />
                                    <span className="player-name">{player.username || "Unknown Pilot"}</span>
                                </div>
                                <div className="col-level">LVL {player.level || 1}</div>
                                <div className="col-networth mobile-hide">
                                    <span className="crypto-val">${(player.credits || 0).toLocaleString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}