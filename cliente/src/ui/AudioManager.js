export class AudioManager {

    constructor() {

        this.context = null;
        this.enabled = false;
        this.timer = null;
        this.noteIndex = 0;

        // Melodía original generada mediante frecuencias.
        this.notes = [
            261.63, 329.63, 392.00, 523.25,
            440.00, 392.00, 329.63, 293.66,
            349.23, 440.00, 523.25, 440.00,
            392.00, 329.63, 293.66, 261.63
        ];
    }

    async toggle() {

        if (!this.context) {

            const AudioContextClass =
                window.AudioContext || window.webkitAudioContext;

            this.context = new AudioContextClass();
        }

        await this.context.resume();

        this.enabled = !this.enabled;

        if (this.enabled) {

            this.playMusic();

        } else {

            clearInterval(this.timer);
            this.timer = null;
        }

        return this.enabled;
    }

    playTone(frequency, duration = 0.2, volume = 0.05,
        type = "sine") {

        if (!this.context || !this.enabled) return;

        const oscillator = this.context.createOscillator();
        const gain = this.context.createGain();

        const now = this.context.currentTime;

        oscillator.type = type;
        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(0.001, now);

        gain.gain.exponentialRampToValueAtTime(
            volume, now + 0.02
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001, now + duration
        );

        oscillator.connect(gain);
        gain.connect(this.context.destination);

        oscillator.start(now);
        oscillator.stop(now + duration);
    }

    playMusic() {

        clearInterval(this.timer);

        this.timer = setInterval(() => {

            const note = this.notes[
                this.noteIndex % this.notes.length
            ];

            this.playTone(note, 0.22, 0.035, "triangle");

            if (this.noteIndex % 4 === 0) {

                this.playTone(note / 2, 0.35, 0.025);
            }

            this.noteIndex++;

        }, 260);
    }

    playCoin() {

        if (!this.enabled) return;

        this.playTone(880, 0.12, 0.09);

        setTimeout(() => {
            this.playTone(1318.51, 0.18, 0.08);
        }, 100);
    }
}