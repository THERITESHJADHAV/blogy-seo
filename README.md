# 🚀 Blogy – AI-Powered Blog Generation & SEO Platform

Blogy is a full-stack AI-powered blog generation and SEO optimization platform designed to automate content creation and search engine ranking. It transforms basic keywords into fully structured, SEO-optimized, and publication-ready blogs.

![Blogy Dashboard](docs/screenshots/dashboard.png)

## 🌟 Key Features

Blogy is built to disrupt the MarTech space by putting organic traffic on autopilot:

### 🧠 Core AI Engine
- **Smart Keyword Clustering**: Automatically generates secondary, LSI, and long-tail keywords using NLP.
- **Dynamic Outline Generation**: Creates SEO-structured H1-H4 headings and FAQ schemas.
- **Humanized Content Writing**: Generates natural language content tailored to specific audiences and tones.
- **GEO Optimization**: Built-in optimization for AI search engines (ChatGPT, Google Gemini, Perplexity).

### 📊 SEO Validation Engine
- Real-time scoring for keyword density (1-2% target).
- Flesch Readability scoring.
- Simulated AI Detection percentage.
- Snippet readiness and internal linking suggestions.

### 📈 SERP & Traffic Analysis
- **SERP Gap Analysis**: Simulates competitor headings and identifies missing topics.
- **Traffic Prediction Model**: Estimates monthly traffic, CTR, and revenue based on keyword difficulty and search volume.

### 🔗 Multi-Platform Export
- Instantly export blogs formatted for:
  - **Medium** (Markdown with tags & canonical URLs)
  - **LinkedIn** (Professional article format)
  - **WordPress** (HTML with Yoast/RankMath settings)
  - **Dev.to** (Markdown with precise frontmatter)
  - **Hashnode** (Markdown with Table of Contents support)

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS (Glassmorphic Dark Mode UI) |
| **Backend** | Node.js, Express.js |
| **AI Model** | Google Gemini 2.0 API (`@google/generative-ai`) |
| **Database** | Lightweight JSON File Storage (No native dependencies) |
| **Icons** | Lucide React |

---

## 📸 Screenshots

| Dashboard & Stats | Blog Generation |
| :---: | :---: |
| ![Dashboard](docs/screenshots/dashboard.png) *View system-wide SEO metrics and recent blogs* | ![Generate](docs/screenshots/generate.png) *Input keywords and watch the 4-stage AI pipeline run* |

| SEO Analysis | Multi-Platform Export |
| :---: | :---: |
| ![Analysis](docs/screenshots/analysis.png) *Detailed breakdown of keyword density and SERP gaps* | ![Export](docs/screenshots/export.png) *Convert to Medium, LinkedIn, WordPress, and more* |

*(Note: To add screenshots, take pictures of the running app and place them in the `docs/screenshots/` repository folder)*

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- NPM or Yarn
- A Google Gemini API Key (Free tier works perfectly!)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/blogy-seo-platform.git
   cd blogy-seo-platform
   ```

2. **Install all dependencies:**
   The repository is structured as a monorepo. Install dependencies for the root, client, and server:
   ```bash
   npm install
   cd client && npm install
   cd ../server && npm install
   ```

3. **Configure Environment Variables:**
   Navigate to the `server/` directory and create/edit the `.env` file:
   ```env
   # server/.env
   PORT=3001
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   > **Note:** If you leave the key empty or as the default string, Blogy will run in **Demo Mode**, using beautifully structured mock data so you can explore the UI immediately.

### Running the Application

From the project root directory, start both the frontend and backend servers concurrently:

```bash
npm run dev
```

- Frontend runs on: `http://localhost:5173`
- Backend API runs on: `http://localhost:3001`

---

## 📁 Project Structure

\`\`\`text
blogy-seo-platform/
├── client/                     # React Frontend
│   ├── src/
│   │   ├── components/         # Reusable UI components (Sidebar, ScoreCards)
│   │   ├── pages/              # Main application views
│   │   └── services/           # Axios API integrations
│   ├── tailwind.config.js      # App design system & animations
│   └── vite.config.js
│
├── server/                     # Express Backend
│   ├── ai/                     # AI Pipeline Modules
│   │   ├── pipeline.js         # Core generation pipeline
│   │   ├── seoValidator.js     # Density, readability calculations
│   │   ├── serpAnalysis.js     # Competitor logic
│   │   ├── linkingEngine.js    # Internal link mapping
│   │   ├── trafficPredictor.js # ML-based traffic estimation
│   │   └── platformAdapter.js  # Export formatters
│   ├── routes/                 # Express API routes
│   ├── db.js                   # JSON-based database engine
│   └── index.js                # Server entry point
│
├── package.json                # Root monorepo configuration
└── README.md
\`\`\`

---

## 🔮 Roadmap

- [ ] Connect with actual Google Search Console API for live SERP data.
- [ ] Implement user authentication and multi-tenant workspaces.
- [ ] Add direct OAuth integrations to automate posting (e.g., auto-publish to WordPress REST API).
- [ ] Introduce custom AI fine-tuning for brand-specific voice.

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
