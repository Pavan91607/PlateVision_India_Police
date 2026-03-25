# 🚔 Plate Vision — Indian Police NP Detect System
### भारतीय पुलिस — Intelligent Vehicle Number Plate Detection

---

## 📁 Project Structure

```
PlateVision_FINAL/
├── server/                    ← Full app with Node.js backend (RECOMMENDED)
│   ├── server.js              ← Express proxy server (bypasses browser CORS)
│   ├── package.json           ← Node.js dependencies
│   ├── START_WINDOWS.bat      ← Double-click to launch on Windows
│   ├── START_MAC_LINUX.sh     ← Run to launch on Mac/Linux
│   ├── SETUP.html             ← Visual setup guide
│   └── public/
│       └── index.html         ← Main app (v12 — all features)
│
├── standalone/
│   ├── plate_vision_3d_hero.html  ← Cinematic 3D landing page (self-contained)
│   └── plate_vision_v12_app.html  ← Full app standalone (no server)
│
├── assets/
│   ├── badge3d.glb            ← 3D model file (GLB format)
│   ├── model_download.webm    ← 3D model preview video
│   ├── ap_police.webp         ← AP Police badge image
│   └── national_emblam.jpg   ← National emblem image
│
└── README.md                  ← This file
```

---

## 🚀 Quick Start

### Option A — Full App with Server (Recommended)
This gives full AI detection capability:

**Windows:**
1. Install Node.js from https://nodejs.org
2. Double-click `server/START_WINDOWS.bat`
3. Open browser → http://localhost:3000

**Mac / Linux:**
1. Install Node.js from https://nodejs.org
2. Open Terminal in the `server/` folder
3. Run: `chmod +x START_MAC_LINUX.sh && ./START_MAC_LINUX.sh`
4. Open browser → http://localhost:3000

**Manual:**
```bash
cd server
npm install
npm start
```

### Option B — Standalone (No Server)
Just open any HTML file directly in your browser:
- `standalone/plate_vision_3d_hero.html` → Cinematic 3D landing page
- `standalone/plate_vision_v12_app.html` → Full app (detection requires server)

---

## 🔑 API Key (Setup Required)

Create a `.env` file in the `server` directory and add your Groq API key:
```env
GROQ_API_KEY=gsk_your_api_key_here
```

- **Model:** llama-3.2-90b-vision-preview
- **Free tier:** 14,400 requests/day
- **Speed:** 1–3 seconds per detection

---

## 🎯 Features

### Landing Page (plate_vision_3d_hero.html)
- **Real 3D GLB model** rendering via Three.js (39,519 vertices)
- Cinematic gold + tricolor lighting
- Mouse parallax interaction
- AP Police badge + National Emblem
- Particle field in saffron/green/white
- Animated orbit rings
- Click "ENTER SYSTEM" → Dashboard

### Main App (index.html / plate_vision_v12_app.html)
- **Login System** — admin/officer roles
- **Intro Animation** — Police officer salute sequence on login
- **Upload & Detect** — Drag & drop vehicle images → AI detects plates
- **Live Camera + Auto-Scan** — Continuous detection every 2/3/5/8 seconds
- **Detection Log** — Searchable history with CSV/JSON export
- **Dashboard** — Stats, charts, repeat offenders table
- **Admin Panel** — User management, system logs

---

## 🛡️ Indian Police Theme

- **भारतीय पुलिस** branding throughout
- AP Police shield badge (custom SVG)
- National Emblem with lion capital
- Ashoka Chakra (☸) spinning emblem
- Tricolor (🇮🇳) accents — saffron, white, green
- सत्यमेव जयते motto
- सेवा सुरक्षा शांति ribbon
- Hindi text: भारतीय पुलिस, निरीक्षक, प्रवेश करें, etc.
- Dark navy + gold color scheme

---

## 👤 Demo Login Credentials

| Role | Username | Password | Badge |
|------|----------|----------|-------|
| Administrator | `admin` | `admin123` | IPS-001 |
| Officer | `officer1` | `pass123` | AP-4521 |

---

## 🏗️ Architecture

```
Browser (public/index.html)
    ↓ fetch('/api/detect', {base64, mimeType})
Node.js server (server.js) — port 3000
    ↓ fetch('https://api.groq.com/...', {Authorization})
Groq API → Llama 4 Scout Vision
    ↓ returns {plates: [...]}
Browser displays results + saves to localStorage
```

The Node.js server is required because browsers block direct calls to Groq API (CORS restriction). The server acts as a proxy.

---

## 📱 Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vanilla HTML/CSS/JS |
| 3D Graphics | Three.js r128 |
| Charts | Chart.js 4.4.1 |
| AI Detection | Groq API — Llama 4 Scout Vision |
| Backend | Node.js + Express |
| Fonts | Orbitron + Rajdhani + Share Tech Mono |
| Storage | localStorage (no database) |
| 3D Model | GLB (glTF Binary) — 39,519 vertices |

---

## 🔧 API Endpoints (server.js)

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | Serves main app |
| POST | `/api/detect` | Proxy to Groq — detect plates |
| POST | `/api/test-key` | Validate API key |

---

## 📦 Dependencies (server)

```json
{
  "express": "^4.18.2",
  "cors": "^2.8.5",
  "node-fetch": "^2.7.0",
  "multer": "^1.4.5"
}
```

---

## 🇮🇳 सत्यमेव जयते — Truth Alone Triumphs

Built for Indian Police · Plate Vision NP Detect System v12
