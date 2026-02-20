import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchCryptoPrices, CryptoData } from '../../Services/cryptoService';
import { saveGame, loadGame, clearSave } from '../../Services/storageService'; 
import { saveToCloud, loadFromCloud, GameData } from '../../Services/firestoreService'; 
import { auth, db } from '../../Utils/firebaseConfig'; 
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, deleteDoc } from 'firebase/firestore'; 
import { audioService } from '../../Services/audioService'; 
import './GameDashboard.css';

// --- ASSETS ---
const ICONS = {
    bitcoin: 'https://cryptologos.cc/logos/bitcoin-btc-logo.svg?v=024',
    ethereum: 'https://cryptologos.cc/logos/ethereum-eth-logo.svg?v=024',
    solana: 'https://cryptologos.cc/logos/solana-sol-logo.svg?v=024'
};

const DRONE_SVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%2300ff88"><path d="M21,11L14,11L14,4L21,11M3,11L10,11L10,4L3,11M21,13L14,13L14,20L21,13M3,13L10,13L10,20L3,13M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 12,10Z"/></svg>`;

type PlanetType = 'bitcoin' | 'ethereum' | 'solana';

interface Inventory {
  bitcoin: number;
  ethereum: number;
  solana: number;
}

interface Mission {
    id: number;
    title: string;
    requirement: string;
    minLevel: number;
    isCompleted: boolean;
    reward: number;
    check: (inv: Inventory, drones: number, laser: number, fuelMax: number) => boolean;
}

export function GameDashboard() {
  const [user, setUser] = useState<User | null>(null);

  // --- Game State ---
  const [credits, setCredits] = useState<number>(1000); 
  const [fuel, setFuel] = useState<number>(100);
  const [maxFuel, setMaxFuel] = useState<number>(100);
  const [inventory, setInventory] = useState<Inventory>({ bitcoin: 0, ethereum: 0, solana: 0 });
  const [level, setLevel] = useState<number>(1);
  const [xp, setXp] = useState<number>(0);

  const [completedMissionIds, setCompletedMissionIds] = useState<number[]>([]);

  const [currentPlanet, setCurrentPlanet] = useState<PlanetType>('bitcoin');
  const [miningStatus, setMiningStatus] = useState<string>('IDLE'); 
  
  const [isDataLoaded, setIsDataLoaded] = useState<boolean>(false);
  
  const [miningSpeed, setMiningSpeed] = useState<number>(800);
  const [laserLevel, setLaserLevel] = useState<number>(1);
  const [drones, setDrones] = useState<number>(0); 
  const [isShopOpen, setIsShopOpen] = useState<boolean>(false);

  const [prices, setPrices] = useState<CryptoData | null>(null);
  const [advisorMessage, setAdvisorMessage] = useState<string>(">> System Booting...");
  const [advisorType, setAdvisorType] = useState<'info' | 'warn' | 'success'>('info');

  const stateRef = useRef({ credits, fuel, inventory, level, xp, miningSpeed, laserLevel, drones, maxFuel, completedMissionIds });
  
  useEffect(() => {
      stateRef.current = { credits, fuel, inventory, level, xp, miningSpeed, laserLevel, drones, maxFuel, completedMissionIds };
  }, [credits, fuel, inventory, level, xp, miningSpeed, laserLevel, drones, maxFuel, completedMissionIds]);

  const [missions, setMissions] = useState<Mission[]>([
      { id: 1, title: "Rookie Miner", requirement: "Mine 0.0005 BTC (Lvl 1)", minLevel: 1, isCompleted: false, reward: 500, check: (inv) => inv.bitcoin >= 0.0005 },
      { id: 2, title: "Automation Era", requirement: "Deploy 1 Drone (Lvl 1)", minLevel: 1, isCompleted: false, reward: 1000, check: (_, d) => d >= 1 },
      { id: 3, title: "Fuel Logistics", requirement: "Upgrade Tank to 150 (Lvl 2)", minLevel: 2, isCompleted: false, reward: 1200, check: (_, __, ___, fMax) => fMax >= 150 },
      { id: 4, title: "Solana Scout", requirement: "Hold 0.05 SOL (Lvl 3)", minLevel: 3, isCompleted: false, reward: 2000, check: (inv) => inv.solana >= 0.05 },
      { id: 5, title: "Laser Tech", requirement: "Reach Laser MK-3 (Lvl 4)", minLevel: 4, isCompleted: false, reward: 3000, check: (_, __, l) => l >= 3 },
  ]);

  const fuelCost = 50;
  const upgradeCost = laserLevel * 500;
  const droneCost = 2000 + (drones * 1000);
  const tankUpgradeCost = maxFuel * 10;

  // --- 1. AUTH & DATA LOADING ---
  useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
          setUser(currentUser);
          
          if (currentUser) {
              setAdvisorMessage(`>> Connecting Uplink: ${currentUser.displayName}...`);
              const cloudData = await loadFromCloud(currentUser.uid);
              
              if (cloudData) {
                  applyGameData(cloudData);
                  setAdvisorMessage(">> Cloud Data Synced. Ready.");
              } else {
                  const localData = loadGame();
                  if (localData) {
                       // FIX: Cast localData to GameData to satisfy TS
                       applyGameData(localData as unknown as GameData);
                       setAdvisorMessage(">> Local Backup Found. Uploading...");
                  } else {
                      setAdvisorMessage(">> New Profile Initialized.");
                  }
              }
          } else {
              const localData = loadGame();
              if (localData) {
                  // FIX: Cast localData to GameData to satisfy TS
                  applyGameData(localData as unknown as GameData);
                  setAdvisorMessage(">> Local Mode (Guest).");
              }
          }
          setIsDataLoaded(true);
          
          // Start Background Music on Load (if possible)
          audioService.startBGM();
      });

      return () => unsubscribe();
  }, []);

  const applyGameData = (data: GameData) => {
      if (!data) return;
      setCredits(data.credits);
      setFuel(data.fuel);
      setInventory(data.inventory);
      setMiningSpeed(data.upgrades.miningSpeed);
      setLaserLevel(data.upgrades.laserLevel);
      setDrones(data.upgrades.drones);
      setMaxFuel(data.upgrades.maxFuel || 100);
      
      // Default values added in case older local saves are missing them
      setLevel(data.level || 1);
      setXp(data.xp || 0);
      
      if (data.completedMissionIds) {
          setCompletedMissionIds(data.completedMissionIds);
          setMissions(prev => prev.map(m => ({
              ...m,
              isCompleted: data.completedMissionIds.includes(m.id)
          })));
      }
  };

  // --- 2. CORE SAVE FUNCTION ---
  const saveNow = useCallback(async () => {
      if (!isDataLoaded) return; 
      
      const current = stateRef.current;
      const gameDataToSave = {
        credits: current.credits,
        fuel: current.fuel,
        inventory: current.inventory,
        level: current.level,
        xp: current.xp,
        upgrades: { 
            miningSpeed: current.miningSpeed, 
            laserLevel: current.laserLevel, 
            drones: current.drones, 
            maxFuel: current.maxFuel 
        },
        completedMissionIds: current.completedMissionIds,
        lastLogin: Date.now()
      };

      saveGame(gameDataToSave);

      if (auth.currentUser) {
          await saveToCloud(auth.currentUser.uid, gameDataToSave, {
              name: auth.currentUser.displayName || "Unknown Commander",
              photo: auth.currentUser.photoURL || ""
          });
      }
  }, [isDataLoaded]);

  // --- 3. AUTO-SAVE INTERVAL ---
  useEffect(() => {
      if (!isDataLoaded) return;
      
      const saveInterval = setInterval(() => {
          saveNow();
      }, 5000); 

      return () => {
          clearInterval(saveInterval);
          saveNow(); 
      };
  }, [isDataLoaded, saveNow]);

  // --- 4. LEVEL UP CHECK ---
  useEffect(() => {
      if (!isDataLoaded) return;
      const nextLevelXp = level * 1000;
      if (xp >= nextLevelXp) {
          audioService.play('levelUp'); // Sound
          setLevel(l => l + 1);
          setAdvisorMessage(`>> PROMOTION: Level ${level + 1} Reached!`);
          setAdvisorType('success');
      }
  }, [xp, level, isDataLoaded]);

  // --- 5. MISSIONS CHECK ---
  useEffect(() => {
      if (!isDataLoaded) return;

      setMissions(prev => prev.map(m => {
          if (!m.isCompleted && !completedMissionIds.includes(m.id) && level >= m.minLevel && m.check(inventory, drones, laserLevel, maxFuel)) {
              
              audioService.play('success'); // Sound
              setCredits(c => c + m.reward);
              setXp(x => x + 200); 
              setAdvisorMessage(`>> OBJECTIVE COMPLETE: "${m.title}"`);
              setAdvisorType('success');
              
              setCompletedMissionIds(ids => [...ids, m.id]);
              
              return { ...m, isCompleted: true };
          }
          if (completedMissionIds.includes(m.id)) {
              return { ...m, isCompleted: true };
          }
          return m;
      }));
  }, [inventory, drones, laserLevel, maxFuel, level, isDataLoaded, completedMissionIds]);

  // --- 6. MARKET & DRONES ---
  useEffect(() => {
    const getData = async () => {
        const data = await fetchCryptoPrices();
        if (data) setPrices(data);
        else setPrices({ bitcoin: { usd: 45000, usd_24h_change: 2.5 }, ethereum: { usd: 3200, usd_24h_change: -1.2 }, solana: { usd: 110, usd_24h_change: 5.0 } });
    };
    getData();
    const interval = setInterval(getData, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (drones === 0) return;
    const droneInterval = setInterval(() => {
        setInventory(prev => ({ ...prev, [currentPlanet]: prev[currentPlanet] + 0.00001 }));
        setXp(prev => prev + 1);
    }, 2000);
    return () => clearInterval(droneInterval);
  }, [drones, currentPlanet]);

  // --- ACTIONS ---
  
  const switchPlanet = (direction: 'next' | 'prev') => {
      audioService.play('click');
      const planets: PlanetType[] = ['bitcoin', 'ethereum', 'solana'];
      const idx = planets.indexOf(currentPlanet);
      const newIdx = direction === 'next' ? (idx + 1) : (idx - 1 + planets.length);
      setCurrentPlanet(planets[newIdx % planets.length]);
  };

  const handleMine = () => {
    if (fuel <= 0) { 
        audioService.play('error');
        setAdvisorMessage(">> ALERT: Fuel Depleted."); 
        setAdvisorType('warn'); 
        return; 
    }
    if (miningStatus === 'MINING') return;

    audioService.play('mine');
    setMiningStatus('MINING');
    
    setTimeout(() => {
      let amount = currentPlanet === 'bitcoin' ? 0.00005 : currentPlanet === 'ethereum' ? 0.0005 : 0.01;
      setInventory(prev => ({ ...prev, [currentPlanet]: prev[currentPlanet] + amount }));
      setFuel(prev => Math.max(0, prev - 5));
      setXp(prev => prev + 10);
      setMiningStatus('IDLE');
    }, miningSpeed);
  };

  const handleSell = (type: PlanetType) => {
    if (inventory[type] > 0 && prices) {
      audioService.play('success');
      const val = inventory[type] * prices[type].usd;
      setInventory(prev => ({ ...prev, [type]: 0 }));
      setCredits(prev => prev + val);
      setAdvisorMessage(`>> Assets Sold. +$${val.toFixed(2)}`);
      setAdvisorType('success');
    } else {
        audioService.play('error');
    }
  };

  // --- SHOP ---
  const buyFuel = () => { 
      if (credits >= fuelCost) { 
          audioService.play('success');
          setCredits(c => c - fuelCost); setFuel(maxFuel); 
      } else audioService.play('error');
  };
  
  const upgradeLaser = () => { 
      if (credits >= upgradeCost) { 
          audioService.play('success');
          setCredits(c => c - upgradeCost); setLaserLevel(l => l + 1); setMiningSpeed(s => Math.max(100, s - 100)); 
      } else audioService.play('error');
  };
  
  const buyDrone = () => { 
      if (credits >= droneCost) { 
          audioService.play('success');
          setCredits(c => c - droneCost); setDrones(d => d + 1); 
      } else audioService.play('error');
  };
  
  const upgradeTank = () => { 
      if (credits >= tankUpgradeCost) { 
          audioService.play('success');
          setCredits(c => c - tankUpgradeCost); setMaxFuel(m => m + 50); setFuel(m => m + 50); setAdvisorMessage(">> Tank Expanded."); setAdvisorType('success'); 
      } else audioService.play('error');
  };

  const handleReset = async () => { 
      const confirmDelete = window.confirm("WARNING: This will wipe YOUR progress permanently. Are you sure?");
      if(confirmDelete) { 
          audioService.play('click');
          clearSave(); 
          if (user) {
              try {
                  setAdvisorMessage(">> Wiping Cloud Data...");
                  await deleteDoc(doc(db, "users", user.uid));
              } catch (e) {
                  console.error("Error deleting cloud data:", e);
              }
          }
          window.location.reload(); 
      } 
  };

  const getPlanetColor = () => {
      if (currentPlanet === 'bitcoin') return '#f7931a';
      if (currentPlanet === 'ethereum') return '#627eea';
      return '#14f195';
  };

  const getPlanetIcon = () => ICONS[currentPlanet];

  return (
    <div className="dashboard-container">
      <header className="hud-header glass-panel">
        <div className="hud-left">
            <div className="hud-group">
                <span className="hud-label">COMMANDER LVL {level}</span>
                <span className="hud-value rank-text">{level === 1 ? 'ROOKIE' : level < 5 ? 'OPERATOR' : 'TYCOON'}</span>
            </div>
            <div className="hud-group">
                <span className="hud-label">BALANCE</span>
                <span className="hud-value val-credits">${credits.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
            </div>
        </div>
        <div className="hud-right">
            <button className="btn-reset" onClick={handleReset} title="Wipe My Data">☠</button>
            <button className="btn-hangar" onClick={() => { setIsShopOpen(true); audioService.play('click'); }}>HANGAR</button>
            <div className="hud-group fuel-group">
                <span className="hud-label">FUEL SYSTEM</span>
                <div className="fuel-bar-container">
                    <div className="fuel-fill" style={{ width: `${(fuel / maxFuel) * 100}%`, background: fuel > (maxFuel*0.2) ? '#00ff88' : '#ff4b4b' }}></div>
                    <div className="fuel-glare"></div>
                </div>
                <span className="fuel-text">{Math.floor(fuel)} / {maxFuel} L</span>
            </div>
        </div>
      </header>

      <div className="dashboard-grid">
        <section className="mining-zone glass-panel">
          <div className="planet-nav">
              <button className="nav-btn prev" onClick={() => switchPlanet('prev')}>
                <span className="chevron">‹</span>
              </button>
              
              <h2 className="panel-title" style={{color: getPlanetColor()}}>SECTOR: {currentPlanet.toUpperCase()}</h2>
              
              <button className="nav-btn next" onClick={() => switchPlanet('next')}>
                <span className="chevron">›</span>
              </button>
          </div>
          <div className="sub-status">LASER: MK-{laserLevel} | FLEET: {drones} UNITS</div>
          
          <div className="planet-container">
            <div className={`celestial-body planet-${currentPlanet} ${miningStatus === 'MINING' ? 'shake-anim' : ''}`}>
              <div className="planet-texture"></div>
              <div className="planet-symbol">
                  <img src={getPlanetIcon()} alt="icon" />
              </div>
              <div className="planet-ring"></div>
              {Array.from({ length: drones }).map((_, i) => (
                  <div key={i} className="drone-orbit-path" style={{ animationDuration: `${4 + (i % 3)}s`, width: `${300 + (i*40)}px`, height: `${300 + (i*40)}px`, animationDelay: `-${i}s` }}>
                      <div className="drone-unit">
                          <img src={DRONE_SVG} alt="drone" />
                          <div className="drone-laser"></div>
                      </div>
                  </div>
              ))}
            </div>
            <div className={`laser-beam ${miningStatus === 'MINING' ? 'fire-laser' : ''}`} style={{background: getPlanetColor(), boxShadow: `0 0 20px ${getPlanetColor()}`}}></div>
            <div className={`laser-impact ${miningStatus === 'MINING' ? 'active' : ''}`}></div>
          </div>

          <div className="controls-area">
             <button className={`btn-mine ${miningStatus === 'MINING' ? 'btn-active' : ''}`} onClick={handleMine} disabled={fuel <= 0} style={{borderColor: getPlanetColor(), color: getPlanetColor()}}>
               {miningStatus === 'MINING' ? 'EXTRACTING...' : 'INITIATE DRILL'}
             </button>
             <div className={`advisor-box type-${advisorType}`}>
                 {user ? <span className="cloud-indicator">☁ CLOUD SYNC ACTIVE</span> : <span className="local-indicator">⚠ LOCAL MODE</span>} <br/>
                 {advisorMessage}
             </div>
          </div>
        </section>

        <div className="right-column">
            <section className="mission-zone glass-panel">
                <h2 className="panel-title">Operations (Lvl {level})</h2>
                <div className="mission-list">
                    {missions.filter(m => level >= m.minLevel).length === 0 && <div className="no-missions">No active missions for this level.</div>}
                    {missions.filter(m => level >= m.minLevel).map(m => (
                        <div key={m.id} className={`mission-item ${m.isCompleted ? 'mission-done' : ''}`}>
                            <div className="mission-info">
                                <span className="mission-title">{m.title}</span>
                                <span className="mission-req">{m.requirement}</span>
                            </div>
                            <div className="mission-status">
                                {m.isCompleted ? <span className="check-icon">✔</span> : <span className="reward-tag">+${m.reward}</span>}
                            </div>
                        </div>
                    ))}
                     {missions.filter(m => level < m.minLevel).length > 0 && (
                         <div className="locked-mission">
                             🔒 Unlock at Level {level + 1}
                         </div>
                     )}
                </div>
            </section>

            <section className="market-zone glass-panel">
            <h2 className="panel-title">Exchange</h2>
            <div className="market-list">
                {(['bitcoin', 'ethereum', 'solana'] as PlanetType[]).map((coin) => (
                    <div key={coin} className={`market-item ${currentPlanet === coin ? 'active-coin' : ''}`}>
                        <div className="item-info">
                            <img src={ICONS[coin]} className="coin-mini-icon" alt={coin} />
                            <div className="resource-details">
                                <span className="res-name">{coin.toUpperCase()}</span>
                                <div className="price-ticker">${prices ? prices[coin].usd.toLocaleString() : '---'}</div>
                            </div>
                        </div>
                        <div className="item-actions">
                            <span className="qty-badge">{inventory[coin].toFixed(4)}</span>
                            <button className="btn-sell" onClick={() => handleSell(coin)} disabled={inventory[coin] <= 0}>SELL</button>
                        </div>
                    </div>
                ))}
            </div>  
            </section>
        </div>
      </div>

      {isShopOpen && (
        <div className="modal-overlay" onClick={() => setIsShopOpen(false)}>
            <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>TECH HANGAR</h2>
                    <button className="btn-close" onClick={() => setIsShopOpen(false)}>✖</button>
                </div>
                <div className="shop-grid">
                    <div className="shop-card"><div className="card-icon fuel-icon">⚡</div><h3>Refuel</h3><p>Full Tank ({maxFuel}L)</p><div className="shop-action"><span className="cost-tag">${fuelCost}</span><button className="btn-buy" onClick={buyFuel} disabled={credits < fuelCost || fuel >= maxFuel}>FILL</button></div></div>
                    <div className="shop-card"><div className="card-icon">🔋</div><h3>Tank+</h3><p>+50L Capacity</p><div className="shop-action"><span className="cost-tag">${tankUpgradeCost}</span><button className="btn-buy" onClick={upgradeTank} disabled={credits < tankUpgradeCost}>UPGRADE</button></div></div>
                    <div className="shop-card"><div className="card-icon laser-icon">◈</div><h3>Laser</h3><p>Drill Speed Up</p><div className="shop-action"><span className="cost-tag">${upgradeCost}</span><button className="btn-buy" onClick={upgradeLaser} disabled={credits < upgradeCost}>UPGRADE</button></div></div>
                    <div className="shop-card highlight-card"><div className="card-icon">🛸</div><h3>Drone</h3><p>Auto-Miner</p><div className="shop-action"><span className="cost-tag">${droneCost}</span><button className="btn-buy" onClick={buyDrone} disabled={credits < droneCost}>DEPLOY</button></div></div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
}