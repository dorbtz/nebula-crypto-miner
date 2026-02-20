// src/Services/authService.ts
import { signInWithPopup, signOut, User } from "firebase/auth";
import { auth, googleProvider } from "../Utils/firebaseConfig";

// התחברות עם גוגל
export const loginWithGoogle = async (): Promise<User | null> => {
    try {
        const result = await signInWithPopup(auth, googleProvider);
        return result.user;
    } catch (error) {
        console.error("Login failed:", error);
        return null;
    }
};

// התנתקות
export const logoutUser = async () => {
    try {
        await signOut(auth);
    } catch (error) {
        console.error("Logout failed:", error);
    }
};