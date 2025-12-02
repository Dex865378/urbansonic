// URBANSONIC - Visualizer
// Creates beautiful audio visualizations

class Visualizer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        this.animationId = null;
        this.currentType = 'frequency';
    }

    // Visualize frequency spectrum (bars)
    visualizeFrequency(dataArray) {
        if (!dataArray || dataArray.length === 0) return;

        this.ctx.fillStyle = '#1a1f3a';
        this.ctx.fillRect(0, 0, this.width, this.height);

        const barWidth = (this.width / dataArray.length) * 2.5;
        let barHeight;
        let x = 0;

        for (let i = 0; i < dataArray.length; i++) {
            barHeight = (dataArray[i] / 255) * this.height;

            const gradient = this.ctx.createLinearGradient(0, this.height - barHeight, 0, this.height);
            gradient.addColorStop(0, '#00f5ff');
            gradient.addColorStop(0.5, '#ff006e');
            gradient.addColorStop(1, '#ffbe0b');

            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(x, this.height - barHeight, barWidth, barHeight);

            this.ctx.shadowBlur = 20;
            this.ctx.shadowColor = '#00f5ff';

            x += barWidth + 1;
        }

        this.ctx.shadowBlur = 0;
    }

    // Visualize waveform (oscilloscope)
    visualizeWaveform(dataArray) {
        if (!dataArray || dataArray.length === 0) return;

        this.ctx.fillStyle = '#1a1f3a';
        this.ctx.fillRect(0, 0, this.width, this.height);

        this.ctx.lineWidth = 3;
        this.ctx.strokeStyle = '#00f5ff';
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = '#00f5ff';

        this.ctx.beginPath();

        const sliceWidth = this.width / dataArray.length;
        let x = 0;

        for (let i = 0; i < dataArray.length; i++) {
            const v = dataArray[i] / 128.0;
            const y = (v * this.height) / 2;

            if (i === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }

            x += sliceWidth;
        }

        this.ctx.lineTo(this.width, this.height / 2);
        this.ctx.stroke();
        this.ctx.shadowBlur = 0;
    }

    // Circular visualizer (radial bars)
    visualizeCircular(dataArray) {
        if (!dataArray || dataArray.length === 0) return;

        this.ctx.fillStyle = '#1a1f3a';
        this.ctx.fillRect(0, 0, this.width, this.height);

        const centerX = this.width / 2;
        const centerY = this.height / 2;
        const radius = Math.min(centerX, centerY) - 50;

        const bars = 128;
        const step = Math.floor(dataArray.length / bars);

        for (let i = 0; i < bars; i++) {
            const value = dataArray[i * step];
            const barHeight = (value / 255) * 100;
            const angle = (Math.PI * 2 * i) / bars;

            const x1 = centerX + Math.cos(angle) * radius;
            const y1 = centerY + Math.sin(angle) * radius;
            const x2 = centerX + Math.cos(angle) * (radius + barHeight);
            const y2 = centerY + Math.sin(angle) * (radius + barHeight);

            const gradient = this.ctx.createLinearGradient(x1, y1, x2, y2);
            gradient.addColorStop(0, '#00f5ff');
            gradient.addColorStop(1, '#ff006e');

            this.ctx.strokeStyle = gradient;
            this.ctx.lineWidth = 3;
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = '#00f5ff';

            this.ctx.beginPath();
            this.ctx.moveTo(x1, y1);
            this.ctx.lineTo(x2, y2);
            this.ctx.stroke();
        }

        this.ctx.shadowBlur = 0;
    }

    // Particle visualizer
    visualizeParticles(dataArray) {
        if (!dataArray || dataArray.length === 0) return;

        this.ctx.fillStyle = 'rgba(26, 31, 58, 0.1)';
        this.ctx.fillRect(0, 0, this.width, this.height);

        const particles = 50;
        const step = Math.floor(dataArray.length / particles);

        for (let i = 0; i < particles; i++) {
            const value = dataArray[i * step];
            const size = (value / 255) * 20;
            const x = (i / particles) * this.width;
            const y = this.height / 2 + (Math.random() - 0.5) * value;

            const hue = (i / particles) * 360;
            this.ctx.fillStyle = `hsl(${hue}, 100%, 50%)`;
            this.ctx.shadowBlur = 20;
            this.ctx.shadowColor = this.ctx.fillStyle;

            this.ctx.beginPath();
            this.ctx.arc(x, y, size, 0, Math.PI * 2);
            this.ctx.fill();
        }

        this.ctx.shadowBlur = 0;
    }

    // Start animation loop
    startAnimation(type = 'frequency') {
        this.currentType = type;

        const animate = () => {
            const dataArray = this.currentType === 'waveform'
                ? audioEngine.getWaveformData()
                : audioEngine.getFrequencyData();

            switch (this.currentType) {
                case 'frequency':
                    this.visualizeFrequency(dataArray);
                    break;
                case 'waveform':
                    this.visualizeWaveform(dataArray);
                    break;
                case 'circular':
                    this.visualizeCircular(dataArray);
                    break;
                case 'particles':
                    this.visualizeParticles(dataArray);
                    break;
            }

            this.animationId = requestAnimationFrame(animate);
        };

        animate();
    }

    stopAnimation() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }

    clear() {
        this.ctx.fillStyle = '#1a1f3a';
        this.ctx.fillRect(0, 0, this.width, this.height);
    }
}

// Background canvas animation (ambient particles)
class BackgroundVisualizer {
    constructor() {
        this.canvas = document.getElementById('bg-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.particles = [];
        this.init();
    }

    init() {
        for (let i = 0; i < 50; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                color: Math.random() > 0.5 ? '#00f5ff' : '#ff006e'
            });
        }

        this.animate();
    }

    animate() {
        this.ctx.fillStyle = 'rgba(10, 14, 39, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0) p.x = this.canvas.width;
            if (p.x > this.canvas.width) p.x = 0;
            if (p.y < 0) p.y = this.canvas.height;
            if (p.y > this.canvas.height) p.y = 0;

            this.ctx.fillStyle = p.color;
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = p.color;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
        });

        this.ctx.shadowBlur = 0;

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize background on load
window.addEventListener('load', () => {
    new BackgroundVisualizer();
});
