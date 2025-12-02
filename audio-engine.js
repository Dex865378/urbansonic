// URBANSONIC - Enhanced Audio Engine
// Handles recording, analysis, sound transformation, and effects

class AudioEngine {
    constructor() {
        this.audioContext = null;
        this.mediaRecorder = null;
        this.audioChunks = [];
        this.analyser = null;
        this.dataArray = null;
        this.recordingDuration = 30;
        this.isRecording = false;

        // Sound layers
        this.layers = {
            bass: { frequencies: [], volume: 0.7 },
            melody: { frequencies: [], volume: 0.8 },
            rhythm: { frequencies: [], volume: 0.6 }
        };

        // Tone.js synths and effects
        this.synths = null;
        this.effects = {
            reverb: null,
            delay: null,
            distortion: null
        };

        // Musical scales
        this.scales = {
            pentatonic: ['C3', 'D3', 'E3', 'G3', 'A3', 'C4', 'D4', 'E4', 'G4', 'A4'],
            major: ['C3', 'D3', 'E3', 'F3', 'G3', 'A3', 'B3', 'C4', 'D4', 'E4'],
            minor: ['C3', 'D3', 'Eb3', 'F3', 'G3', 'Ab3', 'Bb3', 'C4', 'D4', 'Eb4'],
            blues: ['C3', 'Eb3', 'F3', 'Gb3', 'G3', 'Bb3', 'C4', 'Eb4', 'F4', 'G4'],
            chromatic: ['C3', 'C#3', 'D3', 'D#3', 'E3', 'F3', 'F#3', 'G3', 'G#3', 'A3'],
            japanese: ['C3', 'Db3', 'F3', 'G3', 'Ab3', 'C4', 'Db4', 'F4', 'G4', 'Ab4']
        };

        this.currentScale = 'pentatonic';
        this.tempo = 1.0; // 100%
    }

    async init() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    echoCancellation: false,
                    noiseSuppression: false,
                    autoGainControl: false
                }
            });

            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();

            this.analyser = this.audioContext.createAnalyser();
            this.analyser.fftSize = 2048;
            const bufferLength = this.analyser.frequencyBinCount;
            this.dataArray = new Uint8Array(bufferLength);

            const source = this.audioContext.createMediaStreamSource(stream);
            source.connect(this.analyser);

            this.mediaRecorder = new MediaRecorder(stream);
            this.mediaRecorder.ondataavailable = (event) => {
                this.audioChunks.push(event.data);
            };

            return true;
        } catch (error) {
            console.error('Error initializing audio:', error);
            alert('Please allow microphone access to use URBANSONIC');
            return false;
        }
    }

    startRecording() {
        this.audioChunks = [];
        this.isRecording = true;
        this.mediaRecorder.start();
        console.log('Recording started');
    }

    stopRecording() {
        return new Promise((resolve) => {
            this.mediaRecorder.onstop = () => {
                const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
                this.isRecording = false;
                console.log('Recording stopped');
                resolve(audioBlob);
            };
            this.mediaRecorder.stop();
        });
    }

    analyzeAudio() {
        if (!this.analyser) return { bass: 0, melody: 0, rhythm: 0 };

        this.analyser.getByteFrequencyData(this.dataArray);

        const bufferLength = this.dataArray.length;
        const bassRange = Math.floor(bufferLength * 0.1);
        const melodyRange = Math.floor(bufferLength * 0.5);
        const rhythmRange = bufferLength;

        let bassSum = 0, melodySum = 0, rhythmSum = 0;

        for (let i = 0; i < bassRange; i++) {
            bassSum += this.dataArray[i];
        }

        for (let i = bassRange; i < melodyRange; i++) {
            melodySum += this.dataArray[i];
        }

        for (let i = melodyRange; i < rhythmRange; i++) {
            rhythmSum += this.dataArray[i];
        }

        const bass = (bassSum / bassRange) / 255;
        const melody = (melodySum / (melodyRange - bassRange)) / 255;
        const rhythm = (rhythmSum / (rhythmRange - melodyRange)) / 255;

        if (this.isRecording) {
            this.layers.bass.frequencies.push(bass);
            this.layers.melody.frequencies.push(melody);
            this.layers.rhythm.frequencies.push(rhythm);
        }

        return { bass, melody, rhythm };
    }

    async transformToMusic() {
        console.log('Transforming audio to music...');

        await Tone.start();

        // Create effects chain
        this.effects.reverb = new Tone.Reverb({ decay: 2, wet: 0 }).toDestination();
        this.effects.delay = new Tone.FeedbackDelay({ delayTime: '8n', feedback: 0.3, wet: 0 }).connect(this.effects.reverb);
        this.effects.distortion = new Tone.Distortion({ distortion: 0, wet: 0 }).connect(this.effects.delay);

        // Create synths with effects
        this.synths = {
            bass: new Tone.Synth({
                oscillator: { type: 'sine' },
                envelope: { attack: 0.1, decay: 0.2, sustain: 0.5, release: 0.8 }
            }).connect(this.effects.distortion),

            melody: new Tone.PolySynth(Tone.Synth, {
                oscillator: { type: 'triangle' },
                envelope: { attack: 0.05, decay: 0.1, sustain: 0.3, release: 0.5 }
            }).connect(this.effects.distortion),

            rhythm: new Tone.NoiseSynth({
                noise: { type: 'white' },
                envelope: { attack: 0.001, decay: 0.1, sustain: 0 }
            }).connect(this.effects.distortion)
        };

        this.synths.bass.volume.value = Tone.gainToDb(this.layers.bass.volume);
        this.synths.melody.volume.value = Tone.gainToDb(this.layers.melody.volume);
        this.synths.rhythm.volume.value = Tone.gainToDb(this.layers.rhythm.volume);

        const notes = this.generateNotes();

        return notes;
    }

    generateNotes() {
        const scale = this.scales[this.currentScale];
        const bassNotes = ['C2', 'E2', 'G2', 'A2', 'C3'];

        const notes = {
            bass: [],
            melody: [],
            rhythm: []
        };

        const sampleRate = 10;

        // Generate bass line
        for (let i = 0; i < this.layers.bass.frequencies.length; i += sampleRate) {
            const intensity = this.layers.bass.frequencies[i];
            if (intensity > 0.3) {
                const noteIndex = Math.floor(intensity * bassNotes.length);
                notes.bass.push({
                    time: (i / sampleRate * 0.5) / this.tempo,
                    note: bassNotes[Math.min(noteIndex, bassNotes.length - 1)],
                    duration: '4n'
                });
            }
        }

        // Generate melody
        for (let i = 0; i < this.layers.melody.frequencies.length; i += sampleRate) {
            const intensity = this.layers.melody.frequencies[i];
            if (intensity > 0.4) {
                const noteIndex = Math.floor(intensity * scale.length);
                notes.melody.push({
                    time: (i / sampleRate * 0.5) / this.tempo,
                    note: scale[Math.min(noteIndex, scale.length - 1)],
                    duration: '8n'
                });
            }
        }

        // Generate rhythm
        for (let i = 0; i < this.layers.rhythm.frequencies.length; i += sampleRate) {
            const intensity = this.layers.rhythm.frequencies[i];
            if (intensity > 0.5) {
                notes.rhythm.push({
                    time: (i / sampleRate * 0.5) / this.tempo,
                    duration: '32n'
                });
            }
        }

        console.log('Generated notes:', notes);
        return notes;
    }

    async playMusic(notes) {
        if (!this.synths) {
            await this.transformToMusic();
        }

        const now = Tone.now();

        notes.bass.forEach(note => {
            this.synths.bass.triggerAttackRelease(note.note, note.duration, now + note.time);
        });

        notes.melody.forEach(note => {
            this.synths.melody.triggerAttackRelease(note.note, note.duration, now + note.time);
        });

        notes.rhythm.forEach(hit => {
            this.synths.rhythm.triggerAttackRelease(hit.duration, now + hit.time);
        });

        console.log('Playing music...');
    }

    stopMusic() {
        if (this.synths) {
            this.synths.bass.triggerRelease();
            this.synths.melody.releaseAll();
            this.synths.rhythm.triggerRelease();
        }
    }

    setLayerVolume(layer, volume) {
        this.layers[layer].volume = volume;
        if (this.synths && this.synths[layer]) {
            this.synths[layer].volume.value = Tone.gainToDb(volume);
        }
    }

    // Set musical scale
    setScale(scaleName) {
        if (this.scales[scaleName]) {
            this.currentScale = scaleName;
            console.log('Scale changed to:', scaleName);
        }
    }

    // Set tempo
    setTempo(tempoPercent) {
        this.tempo = tempoPercent / 100;
        console.log('Tempo set to:', this.tempo);
    }

    // Toggle and set effects
    toggleEffect(effectName, enabled) {
        if (this.effects[effectName]) {
            this.effects[effectName].wet.value = enabled ? 0.5 : 0;
        }
    }

    setEffectAmount(effectName, amount) {
        if (!this.effects[effectName]) return;

        const normalizedAmount = amount / 100;

        switch (effectName) {
            case 'reverb':
                this.effects.reverb.wet.value = normalizedAmount;
                break;
            case 'delay':
                this.effects.delay.wet.value = normalizedAmount;
                break;
            case 'distortion':
                this.effects.distortion.distortion = normalizedAmount;
                this.effects.distortion.wet.value = normalizedAmount * 0.5;
                break;
        }
    }

    async exportAudio() {
        console.log('Exporting audio...');
        alert('Export feature: Recording will be saved to your downloads folder.\n\nTip: Use your system audio recorder (like Audacity) to capture the playback for now.');
    }

    getFrequencyData() {
        if (!this.analyser) return new Uint8Array(0);
        this.analyser.getByteFrequencyData(this.dataArray);
        return this.dataArray;
    }

    getWaveformData() {
        if (!this.analyser) return new Uint8Array(0);
        const dataArray = new Uint8Array(this.analyser.fftSize);
        this.analyser.getByteTimeDomainData(dataArray);
        return dataArray;
    }

    // Get current state for saving
    getState() {
        return {
            layers: this.layers,
            scale: this.currentScale,
            tempo: this.tempo,
            timestamp: Date.now()
        };
    }
}

const audioEngine = new AudioEngine();
