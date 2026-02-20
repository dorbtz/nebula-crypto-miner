type SoundType = 'mine' | 'success' | 'error' | 'click' | 'levelUp' | 'pling';

class AudioService {
    private sounds: Record<string, HTMLAudioElement> = {};
    private isMuted: boolean = false;
    private bgmAudio: HTMLAudioElement | null = null;

    // --- מערכת ניהול ווליום ---
    private bgmVolume: number = 0.3; 
    private sfxVolume: number = 1.0; 

    // שומרים את הווליום המקורי של כל אפקט
    private baseSfxVolumes: Record<string, number> = {
        mine: 0.4,
        success: 0.5,
        error: 0.5,
        click: 0.4,
        levelUp: 0.6,
        pling: 0.6 // הווליום של צליל הבדיקה
    };

    constructor() {
        // טעינת אפקטים
        this.sounds = {
            mine: new Audio("https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3"), 
            success: new Audio("https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3"),
            error: new Audio("https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.mp3"),
            click: new Audio("https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3"),
            levelUp: new Audio("https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3"),
            pling: new Audio("https://assets.mixkit.co/active_storage/sfx/2570/2570-preview.mp3"), // צליל הבדיקה
        };

        // טעינת מוזיקת רקע
        this.bgmAudio = new Audio("https://www.nasa.gov/universe/data-sonification-sounds-from-around-the-milky-way/");
        this.bgmAudio.loop = true;

        // טעינת הגדרות שמורות
        const savedBgm = localStorage.getItem('bgmVolume');
        const savedSfx = localStorage.getItem('sfxVolume');
        if (savedBgm !== null) this.bgmVolume = parseFloat(savedBgm);
        if (savedSfx !== null) this.sfxVolume = parseFloat(savedSfx);
        const savedMute = localStorage.getItem('isMuted');
        if (savedMute !== null) this.isMuted = savedMute === 'true';

        this.updateBgmVolume();
        this.updateSfxVolumes();
    }

    // --- פעולות ווליום ---
    public setBgmVolume(volume: number) {
        this.bgmVolume = volume;
        localStorage.setItem('bgmVolume', volume.toString());
        this.updateBgmVolume();
    }

    public setSfxVolume(volume: number) {
        this.sfxVolume = volume;
        localStorage.setItem('sfxVolume', volume.toString());
        this.updateSfxVolumes();
    }

    public getBgmVolume() { return this.bgmVolume; }
    public getSfxVolume() { return this.sfxVolume; }
    public getMuteStatus() { return this.isMuted; }

    private updateBgmVolume() {
        if (this.bgmAudio) {
            this.bgmAudio.volume = this.bgmVolume;
        }
    }

    private updateSfxVolumes() {
        for (const key in this.sounds) {
            if (this.baseSfxVolumes[key]) {
                this.sounds[key].volume = this.baseSfxVolumes[key] * this.sfxVolume;
            }
        }
    }

    // --- פעולות השמעה ---
    play(type: SoundType) {
        if (this.isMuted) return;
        const sound = this.sounds[type];
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(e => console.warn("Audio play blocked:", e));
        }
    }

    startBGM() {
        if (this.bgmAudio && !this.isMuted) {
            this.bgmAudio.play().catch(e => console.warn("BGM blocked until user interaction", e));
        }
    }

    stopBGM() {
        if (this.bgmAudio) {
            this.bgmAudio.pause();
        }
    }

    toggleMute(): boolean {
        this.isMuted = !this.isMuted;
        localStorage.setItem('isMuted', this.isMuted.toString());
        
        if (this.isMuted) {
            this.stopBGM();
        } else {
            this.startBGM();
        }
        return this.isMuted;
    }
}

export const audioService = new AudioService();