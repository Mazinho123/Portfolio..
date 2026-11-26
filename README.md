<div align="center">

# 🎮 Devroop Dasgupta // Developer Portfolio
### 🕹️ Retro Handheld RPG Edition · Pokémon Style

[![Developer](https://img.shields.io/badge/Role-AI%2FML%20%26%20Backend%20Developer-blue?style=for-the-badge)](https://github.com/Mazinho123)
[![Location](https://img.shields.io/badge/Location-Bengaluru%2C%20India-orange?style=for-the-badge)](https://github.com/Mazinho123)
[![Portfolio](https://img.shields.io/badge/Theme-GameBoy%20Color%20%2F%20RPG-red?style=for-the-badge)](#-features)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/devroop-dasgupta-991539319/)
[![GitHub](https://img.shields.io/badge/GitHub-Mazinho123-181717?style=for-the-badge&logo=github)](https://github.com/Mazinho123)

<br/>

<img src="assets/title-screen.jpg" alt="Devroop Portfolio - Pokémon Edition Title Screen" width="780" style="border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.4);" />

<p align="center">
  <b>A playable, retro handheld-console developer portfolio built with pure HTML5 Canvas, Web Audio API, and vanilla JavaScript.</b><br/>
  <i>No frameworks · No build steps · Zero dependencies · Pure 8-bit nostalgia</i>
</p>

---

</div>

## 📖 About Me

> *"Hi! I'm a developer who loves turning ideas into fast, friendly products. Currently focused on figuring out life and AI to make stuff easier for people around."*

- 📍 **Location:** Bengaluru, India
- ⚡ **Focus:** AI/ML Systems, Agentic Workflows, Backend Pipelines, Computer Vision
- ☕ **Likes:** Coffee, clean code, games, and Pokémon

---

## 🎯 Key Features

- **🕹️ Playable Handheld Console:** Fully interactive retro console with working D-pad, A/B buttons, and screen effects.
- **⚔️ Turn-Based Project Boss Battles:** Experience projects as Pokémon-style RPG battles where CLI commands act as moves to overcome real engineering problems.
- **🏆 Champion Interview Battle:** Recruiters challenge "Champion Devroop" with interview questions; each answer comes from a real project and lowers their DOUBT bar until they're convinced.
- **🔊 Procedural 8-bit Synthesizer:** Real-time retro sound effects generated on the fly via the Web Audio API.
- **🎨 Canvas-Rendered Pixel Art:** Custom sprites, procedural project creatures, and glowing Pokéball-inspired orbs.
- **⚡ Recruiter "Quick View" Mode:** Toggle instant, accessible view anytime (`#quick` or the top-right button) for a clean, resume-style layout.

---

## ⚔️ Featured Projects & Interactive Battles

<div align="center">
  <img src="assets/battle-demo.jpg" alt="Interactive Project Battle Demo - wt vs Open-Source Model" width="780" style="border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.4);" />
  <p><i>Turn-based project demo: Deploying <code>wt</code> CLI moves against unquantized model weights!</i></p>
</div>

### 1. [wt - Local Weight Tool](https://github.com/Mazinho123/Weight-normalizer)
> **Stack:** Python · Typer CLI · Docker · llama.cpp · GGUF
- Wraps complex local LLM weights, Docker containers, and port orchestration into a single intuitive CLI.
- Automates model planning, GPU image selection, extraction, conversion, and quantization into `.gguf` format.
- Serves quantized models on port 8080 with an OpenAI-compatible API.
- **Includes playable in-game battle demo!**

### 2. [Better-RAG](https://github.com/Mazinho123/Better-RAG-)
> **Stack:** Python · FastAPI · ChromaDB · BM25 · Groq / Ollama
- Production-grade agentic RAG pipeline processing PDF, DOCX, HTML, and TXT files.
- Hybrid search pairing Vector Embeddings and BM25 via Reciprocal Rank Fusion (RRF) with Cross-Encoder reranking.
- Router, multi-step query planner, and an LLM judge verifying citation evidence before answering.

### 3. [Gaze Deviation & Proctoring Detection](https://github.com/Mazinho123/Gaze_deviation_detection-)
> **Stack:** Python · OpenCV · MediaPipe · Computer Vision
- Real-time online exam proctoring proof-of-concept tracking head pose, sustained eye closure, and downward gaze.
- Dynamic 11-feature sliding-window pupil, blink, and fixation analysis to detect suspicious behavior.
- Adaptive thresholding calibrated to camera resolution (720p/480p) to minimize false positives.

---

## 🏆 Champion Interview Battle

Select **Prof. Oak** in the lab (or accept his offer after opening all three Pokéballs) to battle **Champion Devroop**.

- **Pick your challenger:** QUERRET (ML Lead), STACKLE (Backend Lead) or SCOUTLY (Recruiter). Each asks different questions.
- **ASK / BAG / TEAM / RUN:** ask interview questions, use items (Resume → Quick View, GitHub Lens, Business Card), switch roles, or leave.
- **The Champion's party is the projects:** EMBERKIT (wt), CITEOWL (Better-RAG), OCULYNX (Gaze Detection) and ACE (skills & soft skills). The right one switches in for each question and answers with a real feature.
- **Small touches:** switch-in lines, a critical hit that reveals a **SOURCE CODE** chip, a Kubernetes **curveball** answered honestly, and a **CHAMPION BADGE** that unlocks the contact card.
- **Customize:** every question, answer and party member lives in the `champion` block of `js/data.js`.

---

## 🎮 Controls

You can interact using either your keyboard or the on-screen tactile buttons:

| Action | Keyboard | Handheld |
| :--- | :--- | :--- |
| **Move / Navigate** | <kbd>Arrow Keys</kbd> or <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> | **D-Pad** |
| **Confirm / Interact** | <kbd>Z</kbd> or <kbd>Enter</kbd> | **A Button** |
| **Back / Cancel** | <kbd>X</kbd> or <kbd>Esc</kbd> | **B Button** |
| **Trainer Card / Contact** | <kbd>Shift</kbd> | **SELECT** |
| **Start Game** | <kbd>Enter</kbd> | **START** |
| **Toggle Mute** | <kbd>M</kbd> | Topbar sound pill |

---

## 🛠️ Tech Stack

```text
Frontend:   Vanilla JavaScript (ES6+), HTML5 Canvas, CSS3
Audio:      Web Audio API (Procedural 8-bit sound chip synthesis)
Assets:     Custom pixel art matrices & procedural sprite generation
AI/ML:      LLMs & RAG, AI agents, LangChain, scikit-learn, TensorFlow, OpenCV, MediaPipe, llama.cpp
Backend:    Python, FastAPI, REST & SSE APIs, Redis, ChromaDB / FAISS, Flask
Frontend:   TypeScript, React, Next.js, Tailwind CSS
Tools:      Docker, Git, Typer CLI, pytest, Jupyter
```

---

## 🚀 Running Locally

Because this project is built entirely on vanilla web standards, there are **no dependencies to install** and **no build steps**:

### Option 1: Open Directly
Double-click `index.html` or open it in your web browser.

### Option 2: Run a Local Server (Recommended)
```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```
Then navigate to `http://localhost:8000` in your browser.

---

## 📬 Contact & Connect

- **Email:** [dasguptadevroop@gmail.com](mailto:dasguptadevroop@gmail.com)
- **LinkedIn:** [linkedin.com/in/devroop-dasgupta-991539319](https://www.linkedin.com/in/devroop-dasgupta-991539319/)
- **GitHub:** [@Mazinho123](https://github.com/Mazinho123)

---

<div align="center">
  <sub>Built with ❤️ and 8-bit pixels · © 2026 Devroop</sub>
</div>
