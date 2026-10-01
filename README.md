# ╔══════════════════════════════════════╗
# ║        WINTER ARC — 92 DAYS         ║
# ║      DISCIPLINE > MOTIVATION         ║
# ╚══════════════════════════════════════╝

> **"Nobody is coming to save you. Build yourself."**  
> An immersive, cinematic personal discipline, academic mastery, fitness, DSA, communication, and knowledge operating system for the 92-day challenge (1 October – 31 December 2026).

---

## ❄️ Features Overview

1. **Primary Mission Controller (Command Center)**:
   - Real-time time block monitor ("What do I do right now?") with dynamic schedule detection
   - Countdown timer to the next scheduled block
   - Top 3 Daily Non-Negotiables with direct action jump
   - Live telemetry snapshot: Discipline Score, Day in Arc (01/92), Hydration (8-glass target), Daily Step Count (8,000 target)
   - 1-Click **Focus Timer** (Pomodoro 25/50/90m with audio cues) & **7-Step Emergency Reset Protocol**

2. **Daily Missions & Habit Matrix**:
   - Time-blocked schedule (04:50 wake-up protocol through 21:45 sleep guard)
   - 92-day unbroken consistency matrix with spaced streak tracking and category filters

3. **Academic & DSA Command**:
   - **University Syllabi Tracker**: Embedded curriculum tracker for CSE202, CSE205, CSE306, CSE423, INT335, MTH401, and SPA602 with unit-level topic completion
   - **DSA Progression Engine**: LeetCode topic matrix, difficulty distribution, and interactive visualizer
   - **AI Transparency Auditing**: Tracks percentage of code written personally vs. AI-assisted

4. **Fitness, Health & Mind**:
   - Running progression logs (beginner jog/walk intervals, distance, duration, effort)
   - Real-time hydration counter and step tracker
   - Daily reading tracker (10 pages non-negotiable) + quotes journal
   - Spaced repetition vocabulary lab & multilingual speaking lab (English / Hindi / Spanish)
   - Leadership & character reflection prompts

5. **Night Debrief & Analytics**:
   - 7-prompt night debrief journal with "Tomorrow's First Move" commitment
   - 92-day discipline score trend charts, radar analysis, and category breakdown
   - Milestone badges & achievement archive

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19
- **Styling**: Tailwind CSS v4 + Vanilla CSS Design Tokens
- **Animations**: Framer Motion
- **Visualizations**: Recharts
- **Icons**: Lucide React
- **Sound**: Synthesized Web Audio API sound cues (no external audio assets required)
- **Persistence**: High-performance offline-first LocalStorage with optional Supabase cloud sync
- **PWA**: Web App Manifest & Service Worker enabled

---

## 🚀 Deployment Instructions

### Option 1: Automatic Deployment via Vercel (Recommended)

1. **Push this repository to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "feat: Winter Arc 92 Days Command Center"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/winter-arc.git
   git push -u origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com) and log in with your GitHub account.
   - Click **"Add New Project"** and select your `winter-arc` repository.
   - Framework preset will automatically detect **Next.js**.
   - (Optional) Under **Environment Variables**, add:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Click **Deploy**. Vercel will build and assign a free `.vercel.app` production domain with automatic continuous deployment on every `git push`.

---

### Option 2: Automatic Deployment via Netlify

1. Push your code to GitHub following the steps above.
2. Go to [netlify.com](https://netlify.com) and click **"Add new site" > "Import an existing project"**.
3. Select **GitHub** and authorize access to `winter-arc`.
4. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
5. Click **Deploy winter-arc**.

---

### Option 3: Local Production Server

```bash
# 1. Install dependencies
npm install

# 2. Build production bundle
npm run build

# 3. Start production server
npm start
```
The application will be live at `http://localhost:3000`.

---

## 📱 PWA Installation

Once deployed to HTTPS (e.g. on Vercel):
- **Desktop (Chrome/Edge)**: Click the install icon in the URL address bar to install Winter Arc as a standalone desktop app.
- **Mobile (iOS Safari)**: Tap "Share" > "Add to Home Screen".
- **Mobile (Android Chrome)**: Tap the three dots menu > "Install app" or "Add to Home screen".

---

## 🔒 License & Philosophy

Built for operators dedicated to ruthless self-discipline.  
**DISCIPLINE > MOTIVATION**
