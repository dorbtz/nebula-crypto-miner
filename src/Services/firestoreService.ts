import { doc, getDoc, setDoc, collection, query, orderBy, limit, getDocs } from "firebase/firestore"; 
import { db } from "../Utils/firebaseConfig"; // Check your path

// Updated interface to include user profile data for the leaderboard
export interface GameData {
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
    level: number;
    xp: number;
    lastLogin: number;
    completedMissionIds: number[];
    username?: string; // For Leaderboard display
    photoURL?: string; // For Leaderboard display
}

// --- SAVE DATA ---
// Updated to accept user profile (name/photo) for leaderboard visibility
export const saveToCloud = async (userId: string, data: GameData, userProfile?: {name: string, photo: string}) => {
    try {
        const userRef = doc(db, "users", userId);
        
        // Clone data to avoid mutating state directly
        const dataToSave = { ...data };
        
        // If profile info is provided, update it in the doc
        if (userProfile) {
            dataToSave.username = userProfile.name;
            dataToSave.photoURL = userProfile.photo;
        }

        await setDoc(userRef, dataToSave, { merge: true });
        // console.log(">> Cloud Save Success");
    } catch (error) {
        console.error(">> Cloud Save Failed:", error);
    }
};

// --- LOAD DATA ---
export const loadFromCloud = async (userId: string): Promise<GameData | null> => {
    try {
        const userRef = doc(db, "users", userId);
        const docSnap = await getDoc(userRef);

        if (docSnap.exists()) {
            return docSnap.data() as GameData;
        } else {
            console.log(">> New Player Cloud Init");
            return null;
        }
    } catch (error) {
        console.error(">> Cloud Load Failed:", error);
        return null;
    }
};

// --- FETCH LEADERBOARD ---
// Gets the top 10 players sorted by XP (Level)
export const getLeaderboard = async (): Promise<GameData[]> => {
    try {
        const usersRef = collection(db, "users");
        // Sort by XP descending, limit to top 10
        const q = query(usersRef, orderBy("xp", "desc"), limit(10));
        
        const querySnapshot = await getDocs(q);
        const leaders: GameData[] = [];
        
        querySnapshot.forEach((doc) => {
            const data = doc.data() as GameData;
            // Only add if username exists (filtering out empty/corrupt docs)
            if(data.username) {
                leaders.push(data);
            }
        });
        
        return leaders;
    } catch (error) {
        console.error("Error fetching leaderboard:", error);
        return [];
    }
};