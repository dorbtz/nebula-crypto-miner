import { useState, useEffect, useRef } from "react";
import { User } from "firebase/auth";
import { auth } from "../../../Utils/firebaseConfig"; 
import { loginWithGoogle, logoutUser } from "../../../Services/authService";
import { audioService } from "../../../Services/audioService";
import "./Header.css";

export function Header() {
    const [user, setUser] = useState<User | null>(null);
    const [useAlienAvatar, setUseAlienAvatar] = useState<boolean>(true);
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    const [isMuted, setIsMuted] = useState<boolean>(audioService.getMuteStatus());
    const menuRef = useRef<HTMLDivElement>(null);

    // --- סטייט עבור מערכת הווליום ---
    const [bgmVol, setBgmVol] = useState<number>(audioService.getBgmVolume());
    const [sfxVol, setSfxVol] = useState<number>(audioService.getSfxVolume());

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((currentUser) => {
            setUser(currentUser);
        });

        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            unsubscribe();
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // --- פעולות משתמש ---
    const handleLogin = async () => {
        audioService.play('click');
        await loginWithGoogle();
    };

    const handleLogout = async () => {
        audioService.play('click');
        await logoutUser();
        setIsMenuOpen(false);
    };

    const toggleAvatar = () => {
        audioService.play('click');
        setUseAlienAvatar(!useAlienAvatar);
    };

    const toggleMenu = () => {
        audioService.play('click');
        setIsMenuOpen(!isMenuOpen);
    };

    const toggleMute = () => {
        const newMuted = audioService.toggleMute();
        setIsMuted(newMuted);
        audioService.play('click');
    };

    // --- פונקציות ווליום ---
    const handleBgmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = parseFloat(e.target.value);
        setBgmVol(val);
        audioService.setBgmVolume(val);
    };

    const handleSfxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = parseFloat(e.target.value);
        setSfxVol(val);
        audioService.setSfxVolume(val);
    };

    // מנגן את צליל הבדיקה כשמשחררים את העכבר/אצבע מהסליידר
    const handleSfxRelease = () => {
        audioService.play('pling');
    };

    return (
        <div className="Header glass-header">
            <div className="header-logo">
                <div className="logo-shape"></div>
                <h2>ASTRO MINER</h2>
            </div>

            <div className="header-actions">
                <button className="mute-btn" onClick={toggleMute}>
                    {isMuted ? '🔇' : '🔊'}
                </button>

                <div className="user-section" ref={menuRef}>
                    {user ? (
                        <>
                            <div className="user-profile" onClick={toggleMenu}>
                                <div className="avatar">
                                    {useAlienAvatar ? '👽' : '🧑‍🚀'}
                                </div>
                                <span className="username">{user.displayName?.split(' ')[0] || 'Miner'}</span>
                            </div>

                            {isMenuOpen && (
                                <div className="dropdown-menu">
                                    <div className="dropdown-header">
                                        <p className="dropdown-name">{user.displayName}</p>
                                        <p className="dropdown-email">{user.email}</p>
                                    </div>
                                    
                                    <button className="dropdown-item" onClick={toggleAvatar}>
                                        <span className="icon">{useAlienAvatar ? '🧑‍🚀' : '👽'}</span>
                                        Switch Avatar
                                    </button>
                                    
                                    <button className="dropdown-item disabled">
                                        <span className="icon">🔒</span>
                                        My Profile (Locked)
                                    </button>
                                    
                                    <div className="dropdown-divider"></div>

                                    {/* פקדי ווליום חדשים */}
                                    <div className="volume-control">
                                        <label>🎵 BGM Volume</label>
                                        <input 
                                            type="range" 
                                            min="0" 
                                            max="1" 
                                            step="0.01" 
                                            value={bgmVol} 
                                            onChange={handleBgmChange} 
                                        />
                                    </div>

                                    <div className="volume-control">
                                        <label>🔊 SFX Volume</label>
                                        <input 
                                            type="range" 
                                            min="0" 
                                            max="2" 
                                            step="0.05" 
                                            value={sfxVol} 
                                            onChange={handleSfxChange} 
                                            onMouseUp={handleSfxRelease} 
                                            onTouchEnd={handleSfxRelease} 
                                        />
                                    </div>
                                    
                                    <div className="dropdown-divider"></div>
                                    
                                    <button className="dropdown-item logout" onClick={handleLogout}>
                                        <span className="icon">🚪</span>
                                        Disconnect
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <button className="login-btn" onClick={handleLogin}>
                            <span className="btn-text">CONNECT</span>
                            <span className="btn-icon">⚡</span>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}