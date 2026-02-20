const APP_KEY = "nebula_os_save_v1";

export interface GameSaveData {
    credits: number;
    fuel: number;
    inventory: {
        bitcoin: number;
        ethereum: number;
        solana: number;
    };
    upgrades: {
        miningSpeed: number;
        laserLevel: number;
        drones: number;
        maxFuel: number;
    };
    lastLogin: number;
    // --- שדות חדשים שהוספנו כדי לתקן את השגיאה ---
    level: number;
    xp: number;
    completedMissionIds: number[];
}

export const saveGame = (data: GameSaveData): void => {
    try {
        const serialized = JSON.stringify(data);
        localStorage.setItem(APP_KEY, serialized);
        // console.log(">> Data Uplink Established. Game Saved.");
    } catch (err) {
        console.error("Save Failed:", err);
    }
};

export const loadGame = (): GameSaveData | null => {
    try {
        const serialized = localStorage.getItem(APP_KEY);
        if (!serialized) return null;
        return JSON.parse(serialized) as GameSaveData;
    } catch (err) {
        console.error("Load Failed:", err);
        return null;
    }
};

export const clearSave = (): void => {
    localStorage.removeItem(APP_KEY);
};