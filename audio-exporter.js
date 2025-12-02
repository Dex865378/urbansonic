// URBANSONIC - Audio Exporter
// Handles WAV file export using Tone.js Recorder

class AudioExporter {
    constructor() {
        this.recorder = null;
        this.isRecording = false;
    }

    async startRecording() {
        // Create recorder connected to Tone.js destination
        this.recorder = new Tone.Recorder();
        Tone.Destination.connect(this.recorder);

        await this.recorder.start();
        this.isRecording = true;
        console.log('Export recording started');
    }

    async stopRecording() {
        if (!this.recorder || !this.isRecording) return null;

        const recording = await this.recorder.stop();
        this.isRecording = false;
        console.log('Export recording stopped');

        return recording;
    }

    downloadBlob(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();

        setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 100);
    }

    async exportCurrentSymphony(notes) {
        try {
            // Start recording
            await this.startRecording();

            // Play the symphony (this will be captured)
            await audioEngine.playMusic(notes);

            // Wait for playback to finish (30 seconds + buffer)
            await new Promise(resolve => setTimeout(resolve, 31000));

            // Stop recording and get blob
            const blob = await this.stopRecording();

            if (blob) {
                const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
                const filename = `urbansonic-symphony-${timestamp}.wav`;
                this.downloadBlob(blob, filename);
                return true;
            }

            return false;
        } catch (error) {
            console.error('Export error:', error);
            return false;
        }
    }
}

const audioExporter = new AudioExporter();
