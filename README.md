# 🎥 Screen Recorder

A simple, browser-based screen recorder built with vanilla **HTML, CSS, and JavaScript** — no external libraries or frameworks required. Record your screen and microphone together, preview the recording instantly, and download it as a `.webm` file.

## ✨ Features

- 🎥 **Screen recording** using the native `getDisplayMedia()` API
- 🎤 **Microphone recording** mixed in with system/tab audio via the Web Audio API
- ▶️ **Live preview** while recording, and instant playback once stopped
- 💾 **One-click download** of the final recording as a `.webm` file
- ⏸️ **Pause / Resume** controls mid-recording
- ⏹️ **Stop** control (also triggers automatically if you use Chrome's own "Stop sharing" bar)
- ⏱️ Live recording timer
- 🎨 Clean, minimal dark UI — no dependencies, no build step

## 🛠️ Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Browser APIs: `MediaRecorder`, `getDisplayMedia`, `getUserMedia`, `AudioContext`

No npm, no bundler, no frameworks — just three files.

## 📁 Project Structure

```
screen-recorder/
├── index.html   # Page structure and controls
├── style.css    # Styling for the UI
└── script.js    # Recording logic (screen capture, mic capture, audio mixing, MediaRecorder)
```

## 🚀 Getting Started

### Prerequisites

- A Chromium-based browser (Chrome, Edge, Brave) — recommended for best `getDisplayMedia` support
- A local development server (screen/mic capture APIs do **not** work on `file://` URLs — they require `http://localhost` or `https://`)

### Run it locally

1. Clone this repository
   ```bash
   git clone https://github.com/<your-username>/screen-recorder.git
   cd screen-recorder
   ```
2. Serve the folder locally. Easiest option if you're using VS Code:
   - Install the **Live Server** extension
   - Right-click `index.html` → **Open with Live Server**

   Or, if you have Python installed:
   ```bash
   python3 -m http.server 5500
   ```
   then open `http://localhost:5500` in your browser.

3. Click **Start Recording**, choose what to share (screen, window, or tab), and allow microphone access when prompted.
4. Click **Stop** when done — your recording will appear in the preview player with a **Download Recording** link below it.

## 🎮 Usage

| Button | Action |
|---|---|
| **Start Recording** | Prompts for screen share + mic access, then begins recording |
| **Pause** | Pauses the current recording |
| **Resume** | Resumes a paused recording |
| **Stop** | Ends the recording and generates the downloadable file |

## ⚠️ Known Limitations

- System audio capture depends on what the user chooses to share (sharing a specific **Chrome tab** gives the most reliable audio capture; sharing the whole screen may not include system audio on macOS)
- Recordings are saved in `.webm` format; convert to `.mp4` separately if needed for compatibility with other software
- Requires browser permissions for screen sharing and microphone access

## 🗺️ Roadmap / Ideas for Contribution

- [ ] Add support for recording quality/resolution selection
- [ ] Add a countdown before recording starts
- [ ] Add webcam overlay (picture-in-picture) support
- [ ] Add automatic `.mp4` conversion option
- [ ] Add recording history / multiple saved clips in one session

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙌 Contributing

Contributions, issues, and feature requests are welcome. Feel free to open an issue or submit a pull request.
