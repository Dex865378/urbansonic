# 🏙️🎼 URBANSONIC - City Noise Symphony

**Transform urban chaos into musical harmony.**

[![Version](https://img.shields.io/badge/version-2.0-blue.svg)](https://github.com/yourusername/urbansonic)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

---

## 🎯 What is URBANSONIC?

URBANSONIC is an advanced web application that captures city sounds and transforms them into beautiful musical compositions using real-time audio analysis and AI-powered synthesis.

**Record. Transform. Create.**

---

## ✨ Features

### 🎙️ **Core Features**
- **30-Second Recording** - Capture urban audio from your microphone
- **Real-Time Analysis** - Live frequency spectrum visualization
- **3-Layer Synthesis** - Bass, Melody, and Rhythm generation
- **4 Visualizer Modes** - Waveform, Frequency, Circular, Particles

### 🎛️ **Advanced Controls (NEW in v2.0)**
- **6 Musical Scales** - Pentatonic, Major, Minor, Blues, Chromatic, Japanese
- **3 Audio Effects** - Reverb, Delay, Distortion (with intensity control)
- **Tempo Control** - Adjust speed from 50% to 150%
- **Independent Mixing** - Control volume for each layer
- **Visualizer Switching** - Change modes in real-time

### 💾 **Data Management**
- **LocalStorage** - Save your recordings
- **State Preservation** - Resume where you left off
- **Export Ready** - Download functionality (coming soon)

---

## 🚀 Quick Start

### **Option 1: Local**
```bash
# Clone or download the project
cd urbansonic

# Open in browser
# Simply double-click index.html
# OR use a local server:
python -m http.server 8000
# Then visit: http://localhost:8000
```

### **Option 2: Direct**
Just open `index.html` in any modern browser (Chrome/Firefox recommended).

---

## 🎮 How to Use

### **Basic Workflow:**

1. **Click "START RECORDING"**
2. **Allow microphone access** when prompted
3. **Make noise** for 30 seconds:
   - Talk, sing, play music
   - Tap on desk, clap hands
   - Record traffic, construction, nature
4. **Watch the transformation** (processing takes ~5 seconds)
5. **Enjoy your symphony!**

### **Advanced Customization:**

#### **Change Musical Scale:**
```
🎼 Musical Scale → Select from dropdown
```
- **Pentatonic** - Safe, always sounds good
- **Major** - Happy, uplifting
- **Minor** - Sad, emotional
- **Blues** - Groovy, soulful
- **Chromatic** - Experimental
- **Japanese** - Exotic, traditional

#### **Add Audio Effects:**
```
🎚️ Audio Effects → Toggle & Adjust
```
- **🌊 Reverb** - Spacious, cathedral-like
- **🔁 Delay** - Rhythmic echo
- **⚡ Distortion** - Industrial, aggressive

#### **Adjust Tempo:**
```
⏱️ Tempo → Drag slider (50% - 150%)
```

#### **Mix Layers:**
```
🎚️ Mixer → Adjust individual volumes
```
- 🔉 Bass (low frequencies)
- 🎹 Melody (mid frequencies)
- 🥁 Rhythm (high frequencies)

#### **Switch Visualizer:**
```
👁️ Visualizer Mode → Select from dropdown
```
- Waveform, Frequency Bars, Circular, Particles

---

## 🛠️ Technology Stack

| Component | Technology |
|-----------|-----------|
| **Frontend** | HTML5, CSS3, JavaScript (ES6+) |
| **Audio** | Web Audio API, Tone.js |
| **Graphics** | Canvas API |
| **Storage** | LocalStorage API |
| **Fonts** | Google Fonts (Orbitron, Rajdhani) |

---

## 📁 Project Structure

```
urbansonic/
├── index.html          # Main HTML structure
├── styles.css          # Complete styling (cyberpunk theme)
├── app.js              # Main application controller
├── audio-engine.js     # Audio recording, analysis & synthesis
├── visualizer.js       # Real-time audio visualizations
├── README.md           # This file
└── FEATURES.md         # Detailed feature documentation
```

---

## 🎨 Design Philosophy

### **Aesthetic:**
- **Cyberpunk** - Neon colors on dark backgrounds
- **Futuristic** - Modern typography and animations
- **Immersive** - Full-screen experience with effects

### **Color Palette:**
```css
--bg-dark: #0a0e27      /* Deep blue-black */
--primary: #00f5ff       /* Cyan neon */
--secondary: #ff006e     /* Pink neon */
--accent: #ffbe0b        /* Yellow electric */
--text: #e0e0e0          /* Light gray */
```

---

## 🎯 Use Cases

1. **🎵 Music Production**
   - Generate unique musical ideas from environmental sounds
   - Create ambient soundscapes

2. **🎨 Sound Art**
   - Transform everyday sounds into art installations
   - Create "sonic postcards" of different locations

3. **🎓 Education**
   - Teach frequency analysis and sound synthesis
   - Demonstrate musical scales and harmony

4. **🧘 Meditation**
   - Convert chaotic sounds into calming music
   - Create personalized ambient tracks

5. **🎉 Entertainment**
   - Fun way to "play" your environment
   - Share unique symphonies with friends

---

## 💡 Tips for Best Results

### **Recording Environment:**
- ✅ Choose locations with **varied sounds**
- ✅ Mix of **low and high frequencies** works best
- ❌ Avoid pure **wind noise** (dominates spectrum)

### **Scale Selection:**
| Scale | Best For |
|-------|----------|
| Pentatonic | General use, always sounds good |
| Major | Happy, uplifting vibes |
| Minor | Darker, emotional pieces |
| Blues | Groovy, soulful feel |
| Chromatic | Experimental, avant-garde |
| Japanese | Exotic, traditional sound |

### **Effects Usage:**
- **Reverb:** Great for ambient, spacious sounds
- **Delay:** Adds rhythmic interest
- **Distortion:** Use sparingly, can overwhelm

---

## 🐛 Known Limitations

1. **Export:** Currently shows alert (full WAV export coming in next update)
2. **Mobile:** Desktop-optimized (mobile support planned)
3. **Browser:** Requires modern browser with Web Audio API support

---

## 🔮 Roadmap

### **v2.1 (Next)**
- [ ] Real WAV/MP3 export
- [ ] Gallery screen with playback
- [ ] More effects (Chorus, Phaser, Compressor)
- [ ] Preset system (save/load settings)

### **v3.0 (Future)**
- [ ] Machine learning for better sound classification
- [ ] Real-time collaboration
- [ ] Cloud storage
- [ ] Mobile app
- [ ] MIDI export

### **v4.0 (Community)**
- [ ] User accounts
- [ ] Public gallery
- [ ] World map of city sounds
- [ ] Social sharing

---

## 📊 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Edge 90+ | ✅ Full |
| Safari 14+ | ⚠️ Limited |
| Mobile | ⏳ Coming |

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Share your symphonies

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Credits

**Created by:** Antigravity AI Assistant  
**Inspired by:** Urban soundscapes and experimental music  

**Special Thanks:**
- [Tone.js](https://tonejs.github.io/) - Web Audio framework
- [Google Fonts](https://fonts.google.com/) - Typography
- The Web Audio API community

---

## 📚 Learn More

- **Full Feature List:** See [FEATURES.md](FEATURES.md)
- **Web Audio API:** [MDN Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- **Tone.js Guide:** [Official Docs](https://tonejs.github.io/)
- **Music Theory:** [Musictheory.net](https://www.musictheory.net/)

---

## 📧 Contact

Have questions or feedback? Open an issue on GitHub!

---

<div align="center">

**🎵 "Every city has a symphony. Discover yours." 🎵**

Made with ❤️ and 🎶

[⭐ Star on GitHub](https://github.com/yourusername/urbansonic) | [🐛 Report Bug](https://github.com/yourusername/urbansonic/issues) | [💡 Request Feature](https://github.com/yourusername/urbansonic/issues)

</div>
