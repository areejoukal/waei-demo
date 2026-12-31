
class SoundPlayer {
    constructor() {
        this.audioContext = null;
        this.isPlaying = false;
        this.isEnabled = true;
    }

    initAudioContext() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
        return this.audioContext;
    }

    // توليد صوت نغمة بسيطة
    playTone(frequency, duration, type = 'sine', volume = 0.3) {
        const soundEnabled = localStorage.getItem('sounds_enabled') !== 'false';
        if (!soundEnabled) return;

        try {
            const ctx = this.initAudioContext();
            const oscillator = ctx.createOscillator();
            const gainNode = ctx.createGain();
            
            oscillator.type = type;
            oscillator.frequency.value = frequency;
            
            gainNode.gain.setValueAtTime(volume, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
            
            oscillator.connect(gainNode);
            gainNode.connect(ctx.destination);
            
            oscillator.start(ctx.currentTime);
            oscillator.stop(ctx.currentTime + duration);
            
            this.isPlaying = true;
            setTimeout(() => {
                this.isPlaying = false;
            }, duration * 1000);
            
        } catch (error) {
            console.warn('⚠️ خطأ في تشغيل الصوت:', error.message);
        }
    }

    // صوت إشعار (جرس ناعم)
    playNotificationSound() {
        this.playTone(800, 0.3, 'sine', 0.3);
        setTimeout(() => {
            this.playTone(1000, 0.2, 'sine', 0.2);
        }, 150);
    }

    // صوت إكمال (نغمة تصاعدية)
    playCompletionSound() {
        this.playTone(523, 0.15, 'sine', 0.3);
        setTimeout(() => {
            this.playTone(659, 0.15, 'sine', 0.3);
        }, 180);
        setTimeout(() => {
            this.playTone(784, 0.3, 'sine', 0.3);
        }, 360);
    }

    // صوت إنجاز
    playAchievementSound() {
        this.playTone(600, 0.1, 'sine', 0.25);
        setTimeout(() => {
            this.playTone(800, 0.1, 'sine', 0.25);
        }, 120);
        setTimeout(() => {
            this.playTone(1000, 0.2, 'sine', 0.3);
        }, 240);
        setTimeout(() => {
            this.playTone(1200, 0.4, 'sine', 0.35);
        }, 400);
    }

    // صوت إضافة مهمة (نقرة ناعمة)
    playTaskAddedSound() {
        this.playTone(1200, 0.1, 'sine', 0.15);
        setTimeout(() => {
            this.playTone(1000, 0.1, 'sine', 0.15);
        }, 100);
    }

    // صوت تأمل (أجراس)
    playMindfulnessSound() {
        this.playTone(500, 0.5, 'sine', 0.2);
        setTimeout(() => {
            this.playTone(700, 0.5, 'sine', 0.15);
        }, 300);
        setTimeout(() => {
            this.playTone(900, 0.8, 'sine', 0.15);
        }, 600);
    }

    // صوت تذكير
    playReminderSound() {
        this.playTone(600, 0.3, 'sine', 0.25);
        setTimeout(() => {
            this.playTone(600, 0.3, 'sine', 0.25);
        }, 400);
        setTimeout(() => {
            this.playTone(600, 0.5, 'sine', 0.3);
        }, 800);
    }

    // صوت ترحيب
    playWelcomeSound() {
        this.playTone(500, 0.2, 'sine', 0.2);
        setTimeout(() => {
            this.playTone(700, 0.2, 'sine', 0.2);
        }, 250);
        setTimeout(() => {
            this.playTone(900, 0.4, 'sine', 0.25);
        }, 500);
    }

    toggleSounds() {
        const currentState = localStorage.getItem('sounds_enabled') !== 'false';
        const newState = !currentState;
        localStorage.setItem('sounds_enabled', newState ? 'true' : 'false');
        this.isEnabled = newState;
        return newState;
    }

    getSoundsStatus() {
        return localStorage.getItem('sounds_enabled') !== 'false';
    }
}

const soundPlayer = new SoundPlayer();

function playNotificationSound(type = 'notification') {
    const map = {
        'complete': () => soundPlayer.playCompletionSound(),
        'uncomplete': () => soundPlayer.playNotificationSound(),
        'add': () => soundPlayer.playTaskAddedSound(),
        'delete': () => soundPlayer.playNotificationSound(),
        'reminder': () => soundPlayer.playReminderSound(),
        'achievement': () => soundPlayer.playAchievementSound(),
        'mindfulness': () => soundPlayer.playMindfulnessSound(),
        'notification': () => soundPlayer.playNotificationSound()
    };
    const action = map[type] || map.notification;
    if (soundPlayer.getSoundsStatus()) {
        action();
    }
}

function playCompletionSound() {
    if (soundPlayer.getSoundsStatus()) {
        soundPlayer.playCompletionSound();
        console.log('صوت إكمال');
    }
}

function playTaskAddedSound() {
    if (soundPlayer.getSoundsStatus()) {
        soundPlayer.playTaskAddedSound();
        console.log('صوت إضافة');
    }
}

function playSoundForNotification(action) {
    playNotificationSound(action);
    console.log(`تم تشغيل صوت: ${action}`);
}

function playWelcomeSound() {
    setTimeout(() => {
        try {
            soundPlayer.initAudioContext();
            if (soundPlayer.getSoundsStatus()) {
                soundPlayer.playWelcomeSound();
                console.log('صوت ترحيب');
            }
        } catch(e) {
            console.log('انتظار تفاعل المستخدم');
        }
    }, 1500);
}

document.addEventListener('click', function initAudio() {
    try {
        soundPlayer.initAudioContext();
        console.log('تم تهيئة الصوت');
    } catch(e) {}
    document.removeEventListener('click', initAudio);
}, { once: true });

console.log('مكتبة الأصوات (توليد صوتي) تم تحميلها بنجاح!');