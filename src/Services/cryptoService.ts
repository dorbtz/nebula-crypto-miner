// cryptoService.ts

const API_URL = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd&include_24hr_change=true";

export interface CryptoData {
    bitcoin: { usd: number, usd_24h_change: number };
    ethereum: { usd: number, usd_24h_change: number };
    solana: { usd: number, usd_24h_change: number };
}

export const fetchCryptoPrices = async (): Promise<CryptoData | null> => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("API Limit or Error");
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Failed to fetch prices:", error);
        return null; // Handle error gracefully in the component
    }
};