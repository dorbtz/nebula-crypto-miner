import { useState } from 'react';
import './Academy.css';

// --- Types ---
type Category = 'coins' | 'basics' | 'security' | 'defi';

interface Topic {
    id: string;
    category: Category;
    title: string;
    subtitle: string;
    icon: string; // URL or Emoji
    color: string;
    content: string;
    externalLink?: string;
}

// --- DATA BANK (תוכן מקצועי ומחקר) ---
const academyData: Topic[] = [
    // --- COINS ---
    {
        id: 'btc',
        category: 'coins',
        title: 'Bitcoin (BTC)',
        subtitle: 'The King of Crypto',
        icon: 'https://cryptologos.cc/logos/bitcoin-btc-logo.svg?v=024',
        color: '#f7931a',
        content: "Bitcoin, created by Satoshi Nakamoto in 2009, is the first decentralized cryptocurrency. It operates on a Proof-of-Work consensus. With a hard cap of 21 million coins, it is often referred to as 'Digital Gold' due to its scarcity. It serves as a store of value and a hedge against inflation.",
        externalLink: "https://bitcoin.org/en/how-it-works"
    },
    {
        id: 'eth',
        category: 'coins',
        title: 'Ethereum (ETH)',
        subtitle: 'The World Computer',
        icon: 'https://cryptologos.cc/logos/ethereum-eth-logo.svg?v=024',
        color: '#627eea',
        content: "Ethereum introduced 'Smart Contracts' - self-executing code that powers Decentralized Applications (dApps). Unlike Bitcoin, which is mainly money, Ethereum is a platform. It recently switched to 'Proof-of-Stake' (The Merge) to reduce energy consumption by 99%.",
        externalLink: "https://ethereum.org/en/what-is-ethereum/"
    },
    {
        id: 'sol',
        category: 'coins',
        title: 'Solana (SOL)',
        subtitle: 'High Performance L1',
        icon: 'https://cryptologos.cc/logos/solana-sol-logo.svg?v=024',
        color: '#14f195',
        content: "Solana is known for its incredible speed and low transaction costs. It uses a unique 'Proof of History' mechanism. It is a major competitor to Ethereum, often used for NFTs and Gaming due to its ability to handle thousands of transactions per second.",
        externalLink: "https://solana.com/"
    },
    // --- BASICS ---
    {
        id: 'blockchain',
        category: 'basics',
        title: 'Blockchain 101',
        subtitle: 'The Underlying Tech',
        icon: '🔗',
        color: '#ffffff',
        content: "A blockchain is a distributed database that is shared among the nodes of a computer network. It stores information electronically in digital format. Blockchains are best known for their crucial role in cryptocurrency systems for maintaining a secure and decentralized record of transactions.",
        externalLink: "https://www.investopedia.com/terms/b/blockchain.asp"
    },
    {
        id: 'mining',
        category: 'basics',
        title: 'Mining vs Staking',
        subtitle: 'Consensus Mechanisms',
        icon: '⛏️',
        color: '#ff4b4b',
        content: "Proof of Work (Mining) involves solving complex puzzles to secure the network (like Bitcoin). Proof of Stake (Staking) involves locking up coins to validate transactions (like Ethereum). Staking is more energy-efficient, while Mining is considered more robust but energy-intensive."
    },
    // --- SECURITY ---
    {
        id: 'wallets',
        category: 'security',
        title: 'Crypto Wallets',
        subtitle: 'Hot vs Cold Storage',
        icon: '🛡️',
        color: '#00ff88',
        content: "A 'Hot Wallet' (like MetaMask) is connected to the internet - good for trading, but risky. A 'Cold Wallet' (like Ledger) is offline hardware - the safest place for long-term holding. Rule #1: Never share your Seed Phrase (12-24 words).",
        externalLink: "https://www.coinbase.com/learn/crypto-basics/what-is-a-crypto-wallet"
    },
    {
        id: 'scams',
        category: 'security',
        title: 'Avoiding Scams',
        subtitle: 'Phishing & Rug Pulls',
        icon: '⚠️',
        color: '#ffcc00',
        content: "Never click on suspicious links. No support team will ever ask for your password. Beware of 'Rug Pulls' where developers abandon a project and run with the money. Always DYOR (Do Your Own Research)."
    }
];

export function Academy() {
    const [activeTab, setActiveTab] = useState<Category>('coins');
    const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);

    // Filter data based on active tab
    const filteredData = academyData.filter(item => item.category === activeTab);

    return (
        <div className="Academy">
            
            {/* --- HEADER --- */}
            <div className="academy-header">
                <div className="header-content">
                    <h1>NEBULA <span className="text-highlight">ACADEMY</span></h1>
                    <p>INTERSTELLAR FINANCIAL KNOWLEDGE BASE</p>
                </div>
                <div className="academy-badge">
                    V 2.0 // PRO
                </div>
            </div>

            {/* --- NAVIGATION TABS --- */}
            <div className="academy-tabs">
                <button className={`tab-btn ${activeTab === 'coins' ? 'active' : ''}`} onClick={() => setActiveTab('coins')}>ASSETS (COINS)</button>
                <button className={`tab-btn ${activeTab === 'basics' ? 'active' : ''}`} onClick={() => setActiveTab('basics')}>FUNDAMENTALS</button>
                <button className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>SECURITY & RISK</button>
            </div>

            {/* --- CONTENT GRID --- */}
            <div className="academy-grid">
                {filteredData.map((item) => (
                    <div 
                        key={item.id} 
                        className="topic-card"
                        onClick={() => setSelectedTopic(item)}
                        style={{ borderTop: `3px solid ${item.color}` }}
                    >
                        <div className="card-icon-area">
                            {item.icon.startsWith('http') ? (
                                <img src={item.icon} alt={item.title} className="coin-logo" />
                            ) : (
                                <span className="emoji-icon">{item.icon}</span>
                            )}
                        </div>
                        <div className="card-info">
                            <h3>{item.title}</h3>
                            <span className="subtitle">{item.subtitle}</span>
                        </div>
                        <button className="read-more-btn">ACCESS DATA</button>
                    </div>
                ))}
            </div>

            {/* --- READING MODAL (HOLOGRAPHIC OVERLAY) --- */}
            {selectedTopic && (
                <div className="modal-overlay" onClick={() => setSelectedTopic(null)}>
                    <div className="reading-panel" onClick={(e) => e.stopPropagation()}>
                        <div className="panel-header" style={{ borderBottomColor: selectedTopic.color }}>
                            <h2>{selectedTopic.title}</h2>
                            <button className="close-btn" onClick={() => setSelectedTopic(null)}>✖</button>
                        </div>
                        
                        <div className="panel-content">
                            <div className="panel-meta">
                                <span className="meta-tag" style={{ color: selectedTopic.color }}>
                                    {selectedTopic.category.toUpperCase()}
                                </span>
                            </div>
                            
                            <p className="main-text">{selectedTopic.content}</p>

                            {selectedTopic.externalLink && (
                                <a 
                                    href={selectedTopic.externalLink} 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="external-uplink"
                                >
                                    OPEN EXTERNAL SOURCE [↗]
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}