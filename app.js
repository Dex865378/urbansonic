// URBANSONIC - Enhanced Main Application
// Orchestrates the entire app flow with advanced features

class App {
    constructor() {
        this.currentScreen = 'main-screen';
        this.visualizer = null;
        this.waveformVisualizer = null;
        this.recordingTimer = null;
        this.timeLeft = 30;
        this.generatedNotes = null;
        this.isPlaying = false;
        this.currentVisualizerMode = 'circular';
        this.savedRecordings = [];
        this.loadSavedRecordings();
    }

    async init() {
        console.log('🎵 URBANSONIC initializing...');

        this.setupEventListeners();
        this.visualizer = new Visualizer('visualizer');
        this.waveformVisualizer = new Visualizer('waveform');

        console.log('✅ App ready!');
    }

    setupEventListeners() {
        // Recording controls
        document.getElementById('start-btn').addEventListener('click', () => this.startRecording());
        document.getElementById('stop-btn').addEventListener('click', () => this.stopRecording());

        // Playback controls
        document.getElementById('play-btn').addEventListener('click', () => this.playMusic());
        document.getElementById('pause-btn').addEventListener('click', () => this.pauseMusic());

        // Actions
        document.getElementById('download-btn').addEventListener('click', () => this.downloadMusic());
        document.getElementById('new-recording-btn').addEventListener('click', () => this.newRecording());

        // Volume sliders
        ['bass', 'melody', 'rhythm'].forEach(layer => {
            const slider = document.getElementById(`${layer}-volume`);
            slider.addEventListener('input', (e) => {
                const volume = e.target.value / 100;
                audioEngine.setLayerVolume(layer, volume);
                e.target.nextElementSibling.textContent = `${e.target.value}%`;
            });
        });

        // Scale selector
        document.getElementById('scale-selector').addEventListener('change', (e) => {
            audioEngine.setScale(e.target.value);
            this.regenerateNotes();
        });

        // Visualizer mode
        document.getElementById('visualizer-mode').addEventListener('change', (e) => {
            this.currentVisualizerMode = e.target.value;
            if (this.isPlaying) {
                this.waveformVisualizer.stopAnimation();
                this.waveformVisualizer.startAnimation(this.currentVisualizerMode);
            }
        });

        // Tempo control
        document.getElementById('tempo-control').addEventListener('input', (e) => {
            const tempo = e.target.value;
            audioEngine.setTempo(tempo);
            document.getElementById('tempo-value').textContent = `${tempo}%`;
            this.regenerateNotes();
        });

        // Effects toggles
        ['reverb', 'delay', 'distortion'].forEach(effect => {
            const toggle = document.getElementById(`${effect}-toggle`);
            const slider = document.getElementById(`${effect}-amount`);

            toggle.addEventListener('change', (e) => {
                slider.disabled = !e.target.checked;
                audioEngine.toggleEffect(effect, e.target.checked);
                if (e.target.checked) {
                    audioEngine.setEffectAmount(effect, slider.value);
                }
            });

            slider.addEventListener('input', (e) => {
                if (toggle.checked) {
                    audioEngine.setEffectAmount(effect, e.target.value);
                }
            });
        });
    }

    async startRecording() {
        console.log('Starting recording...');

        const initialized = await audioEngine.init();
        if (!initialized) return;

        this.showScreen('recording-screen');
        audioEngine.startRecording();

        this.timeLeft = 30;
        this.updateTimer();
        this.recordingTimer = setInterval(() => {
            this.timeLeft--;
            this.updateTimer();

            if (this.timeLeft <= 0) {
                this.stopRecording();
            }
        }, 1000);

        this.visualizer.startAnimation('circular');
        this.updateSoundLayers();
    }

    updateTimer() {
        document.getElementById('timer').textContent = this.timeLeft;
    }

    updateSoundLayers() {
        const update = () => {
            if (!audioEngine.isRecording) return;

            const levels = audioEngine.analyzeAudio();

            document.querySelector('#layer-bass .layer-fill').style.width = `${levels.bass * 100}%`;
            document.querySelector('#layer-melody .layer-fill').style.width = `${levels.melody * 100}%`;
            document.querySelector('#layer-rhythm .layer-fill').style.width = `${levels.rhythm * 100}%`;

            requestAnimationFrame(update);
        };

        update();
    }

    async stopRecording() {
        console.log('Stopping recording...');

        if (this.recordingTimer) {
            clearInterval(this.recordingTimer);
            this.recordingTimer = null;
        }

        await audioEngine.stopRecording();
        this.visualizer.stopAnimation();
        this.showProcessing();
    }

    async showProcessing() {
        this.showScreen('processing-screen');

        const statusEl = document.getElementById('processing-status');
        const progressEl = document.getElementById('progress-fill');

        const steps = [
            { text: 'Analyzing frequencies...', progress: 20 },
            { text: 'Detecting patterns...', progress: 40 },
            { text: 'Generating bass line...', progress: 60 },
            { text: 'Creating melody...', progress: 80 },
            { text: 'Finalizing symphony...', progress: 100 }
        ];

        for (const step of steps) {
            statusEl.textContent = step.text;
            progressEl.style.width = `${step.progress}%`;
            await this.sleep(800);
        }

        this.generatedNotes = await audioEngine.transformToMusic();

        await this.sleep(500);
        this.showPlayer();
    }

    showPlayer() {
        this.showScreen('player-screen');
        this.drawWaveform();

        setTimeout(() => {
            this.playMusic();
        }, 500);
    }

    drawWaveform() {
        const canvas = document.getElementById('waveform');
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;

        ctx.fillStyle = '#1a1f3a';
        ctx.fillRect(0, 0, width, height);

        const bassData = audioEngine.layers.bass.frequencies;
        const melodyData = audioEngine.layers.melody.frequencies;

        ctx.strokeStyle = '#00f5ff';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00f5ff';

        ctx.beginPath();
        const step = width / bassData.length;
        bassData.forEach((value, i) => {
            const x = i * step;
            const y = height / 2 + (value - 0.5) * height * 0.8;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();

        ctx.strokeStyle = '#ff006e';
        ctx.shadowColor = '#ff006e';
        ctx.beginPath();
        melodyData.forEach((value, i) => {
            const x = i * step;
            const y = height / 2 + (value - 0.5) * height * 0.6;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();

        ctx.shadowBlur = 0;
    }

    async playMusic() {
        if (!this.generatedNotes) return;

        this.isPlaying = true;
        document.getElementById('play-btn').style.display = 'none';
        document.getElementById('pause-btn').style.display = 'inline-flex';

        // Start visualizer
        this.waveformVisualizer.startAnimation(this.currentVisualizerMode);

        await audioEngine.playMusic(this.generatedNotes);

        let currentTime = 0;
        const duration = 30;
        const interval = setInterval(() => {
            currentTime++;
            document.getElementById('current-time').textContent = this.formatTime(currentTime);

            if (currentTime >= duration) {
                clearInterval(interval);
                this.pauseMusic();
            }
        }, 1000);
    }

    pauseMusic() {
        this.isPlaying = false;
        document.getElementById('play-btn').style.display = 'inline-flex';
        document.getElementById('pause-btn').style.display = 'none';

        this.waveformVisualizer.stopAnimation();
        audioEngine.stopMusic();
    }

    downloadMusic() {
        audioEngine.exportAudio();
    }

    async regenerateNotes() {
        if (audioEngine.layers.bass.frequencies.length > 0) {
            this.generatedNotes = audioEngine.generateNotes();
            console.log('Notes regenerated with new settings');
        }
    }

    newRecording() {
        // Save current recording before resetting
        if (this.generatedNotes) {
            this.saveRecording();
        }

        this.showScreen('main-screen');
        this.generatedNotes = null;
        audioEngine.layers.bass.frequencies = [];
        audioEngine.layers.melody.frequencies = [];
        audioEngine.layers.rhythm.frequencies = [];
    }

    // Gallery Management
    saveRecording() {
        const recording = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            state: audioEngine.getState(),
            notes: this.generatedNotes,
            name: `Symphony ${this.savedRecordings.length + 1}`
        };

        this.savedRecordings.push(recording);
        localStorage.setItem('urbansonic_recordings', JSON.stringify(this.savedRecordings));

        alert('✅ Recording saved to gallery!');
        console.log('Recording saved:', recording);
    }

    loadSavedRecordings() {
        const saved = localStorage.getItem('urbansonic_recordings');
        if (saved) {
            this.savedRecordings = JSON.parse(saved);
            console.log('Loaded recordings:', this.savedRecordings.length);
        }
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        document.getElementById(screenId).classList.add('active');
        this.currentScreen = screenId;
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Global app instance
let app;

document.addEventListener('DOMContentLoaded', () => {
    app = new App();
    app.init();
});
