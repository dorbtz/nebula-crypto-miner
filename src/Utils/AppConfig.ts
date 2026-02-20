class AppConfig {
    // API base URL for future MongoDB/Express integration
    public readonly apiUrl = "http://localhost:5000/api/miner"; 
    
    // External Assets
    public readonly spaceBgm = "https://www.nasa.gov/universe/data-sonification-sounds-from-around-the-milky-way/";
}

export const appConfig = new AppConfig();