import { useState, useRef } from 'react';
import "./About.css";

// Assets Imports
import commanderImg from "../../assets/n1_commander_holo.png";
import alienPrankImg from "../../assets/alien_prank.png"; 
import alarmSound from "../../assets/alarm.mp3"; 

export function About() {
    // --- STATE MANAGEMENT ---
    const [showPrank, setShowPrank] = useState(false);
    const [isSecretUnlocked, setIsSecretUnlocked] = useState(false); // Controls the reveal of the red button
    const [isDecrypting, setIsDecrypting] = useState(false); // Controls the hacking animation
    
    // Audio Reference
    const audioRef = useRef<HTMLAudioElement>(null);

    // --- HANDLERS ---

    // 1. Reveal Mechanic: Decrypt the hidden data
    const handleDecrypt = () => {
        setIsDecrypting(true);
        // Simulate hacking delay
        setTimeout(() => {
            setIsDecrypting(false);
            setIsSecretUnlocked(true);
        }, 2000);
    };

    // 2. The Prank: What happens when the red button is pressed
    const handleRedButtonClick = () => {
        setShowPrank(true);
        if (audioRef.current) {
            audioRef.current.volume = 0.4;
            audioRef.current.currentTime = 0;
            audioRef.current.play().catch(e => console.error("Audio failed:", e));
        }

        setTimeout(() => {
            setShowPrank(false);
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
        }, 4500);
    };

    return (
        <div className="About">
            
            <div className="bg-grid"></div>
            <audio ref={audioRef} src={alarmSound} preload="auto"></audio>

            {/* --- PRANK OVERLAY --- */}
            {showPrank && (
                <div className="prank-overlay">
                    <div className="prank-content">
                        <h2 className="prank-title">⚠️ BREACH DETECTED ⚠️</h2>
                        <img src={alienPrankImg} alt="Funny Alien" className="prank-img shake-anim" />
                        <p className="prank-text">COMMANDER DOR IS WATCHING YOU.</p>
                        <p className="prank-subtext">Incident reported to Galactic HR.</p>
                    </div>
                </div>
            )}

            <div className="intel-container">
                
                {/* --- HEADER --- */}
                <div className="intel-header">
                    <div className="header-left">
                        <div className="warning-badge">CLASSIFIED // LEVEL 10</div>
                        <h2>FLIGHT DECK LOGS</h2>
                    </div>
                    <div className="header-right">
                        <div className="live-indicator">
                            <span className="dot">●</span> SYSTEM STABLE
                        </div>
                    </div>
                </div>

                <div className="intel-layout">
                    
                    {/* --- LEFT COLUMN: THE LORE & SECRETS --- */}
                    <div className="col-data">
                        
                        {/* Story Card */}
                        <div className="data-card mission-card">
                            <h3 className="card-title">{">> CAPTAIN'S LOG: STARDATE 2024.5"}</h3>
                            <div className="typing-text">
                                <p>
                                    <strong>VESSEL:</strong> NEBULA-1 (React-Class Cruiser)<br/>
                                    <strong>MISSION:</strong> To refactor the fabric of the crypto-verse.<br/>
                                    <strong>STATUS:</strong> We are currently orbiting the Ethereum Belt. 
                                    Supplies are low, but our code coverage is 100%. 
                                    The crew is fueled by caffeine and pure ambition.
                                </p>
                                <br/>
                                <p className="lore-quote">"In space, no one can hear you debug."</p>
                            </div>
                        </div>

                        {/* Tech Specs (Styled as Ship Components) */}
                        <div className="tech-grid">
                            <div className="stat-item">
                                <span className="lbl">ENGINE</span>
                                <span className="val">VITE TURBO</span>
                            </div>
                            <div className="stat-item">
                                <span className="lbl">SHIELDS</span>
                                <span className="val">TYPE-SCRIPT</span>
                            </div>
                            <div className="stat-item">
                                <span className="lbl">DATABASE</span>
                                <span className="val">FIREBASE CORE</span>
                            </div>
                            <div className="stat-item">
                                <span className="lbl">PILOT</span>
                                <span className="val">DOR BEN TZUR</span>
                            </div>
                        </div>

                        {/* --- THE EASTER EGG SECTION --- */}
                        <div className="secret-section">
                            
                            {/* State 1: Locked - The user sees this first */}
                            {!isSecretUnlocked && !isDecrypting && (
                                <div className="encrypted-panel" onClick={handleDecrypt}>
                                    <div className="lock-icon">🔒</div>
                                    <div className="encrypted-text">
                                        <h3>RESTRICTED PROTOCOLS</h3>
                                        <p>Click to attempt decryption...</p>
                                    </div>
                                </div>
                            )}

                            {/* State 2: Decrypting Animation */}
                            {isDecrypting && (
                                <div className="decrypting-panel">
                                    <span className="scramble-text">ACCESSING MAINFRAME...</span>
                                    <div className="loader-bar"><div className="loader-fill"></div></div>
                                </div>
                            )}

                            {/* State 3: Unlocked - The Button Appears! */}
                            {isSecretUnlocked && (
                                <div className="red-button-container slide-in">
                                    <div className="caution-stripe">⚠ DANGER ZONE ⚠</div>
                                    <p className="warning-text">DO NOT PRESS UNDER ANY CIRCUMSTANCES</p>
                                    <button className="big-red-button" onClick={handleRedButtonClick}>
                                        <span className="blinking-text">DO NOT PRESS</span>
                                    </button>
                                </div>
                            )}
                        </div>

                    </div>

                    {/* --- RIGHT COLUMN: THE COMMANDER --- */}
                    <div className="col-visual">
                        <div className="holo-projector">
                            
                            <div className="hologram-container">
                                <div className="holo-scanline"></div>
                                <div className="holo-glitch-layer glitch-1"></div>
                                <div className="holo-glitch-layer glitch-2"></div>
                                <img src={commanderImg} alt="Commander Hologram" className="commander-holo" />
                                <div className="holo-overlay"></div>
                            </div>

                            <div className="projector-base">
                                <div className="light-beam"></div>
                                <div className="base-ring"></div>
                            </div>

                            <div className="commander-info">
                                <h1 className="name">Dor BT</h1>
                                <span className="rank">GRAND ADMIRAL</span>
                                <div className="id-tag">CLEARANCE: OMEGA</div>
                            </div>

                        </div>
                    </div>

                </div>

                {/* Corners */}
                <div className="corner c-tl"></div>
                <div className="corner c-tr"></div>
                <div className="corner c-bl"></div>
                <div className="corner c-br"></div>
                
            </div>
        </div>
    );
}