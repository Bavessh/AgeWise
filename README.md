# AGEWISE – SMART AGE CALCULATOR

Welcome to **AgeWise**, a complete, production-quality, premium full-stack age calculation and lifespan analytics platform. This application features complex date arithmetic, customizable shareable lifetime cards, interactive data dashboards, and secure Google OAuth 2.0 integration. Designed with clean, glassmorphic visual hierarchies, it is fully optimized for desktop and mobile displays.

---

## 🚀 Key Features

1. **Smart Age Calculator**
   - Precise date calculations handling varying calendar month lengths and leap years.
   - Outputs exact age breakdown (years, months, days) along with lifetime totals (days, weeks, months, hours).
   - Reveals astrological zodiac signs, day-of-week birth parameters, and countdowns to upcoming birthdays.
   - Robust date restriction guards that prevent future-date inputs.

2. **Secure Google Sign-In**
   - Real, standard OAuth 2.0 flow securely authenticating users through Google's authorization endpoints.
   - Seamlessly extracts user profile metadata (public name, email, and photo) to personalize the experience.
   - Features a custom **Developer Sandbox Mode** fallback to allow immediate end-to-end evaluation without requiring GCP setups.

3. **Custom shareable Age Card**
   - Premium holographic glassmorphism layout containing user profiles, timeline parameters, and astrological assets.
   - Integrated with **html2canvas** to support crisp, high-resolution PNG image exports for physical downloads.

4. **Analytics Dashboard**
   - Dual reactive charts powered by **Chart.js**:
     - *My Life Journey (Pie Chart)*: Years lived vs. remaining relative to average 80-year lifespans.
     - *Life in Numbers (Bar Chart)*: Scaled comparison mapping your total milestones (Years, Months, Weeks, Days).
   - Responsive canvas scaling with high-contrast, theme-reactive label overlays.

5. **Searchable FAQ Accordion**
   - Live query string filtration on accordion cards.
   - Rigid single-card expansion system built with fluid height transitions.

6. **Theme Management**
   - Beautiful dark/light styles with automatic device system preferences detection and localized storage retention.

---

## 🛠️ Technology Stack

- **Backend Platform:** Node.js, Express (adapted to host the microservices container and perform token exchange).
- **Frontend Framework:** React 19, TypeScript, Vite.
- **Styling Utility:** Tailwind CSS v4.
- **Data Visualizations:** Chart.js, React-ChartJS-2.
- **Micro-Interactions:** Motion (`motion/react`).
- **Exporter Library:** html2canvas.

---

## 📁 Repository Structure

```
├── /dist/                  # Compiled production build assets
├── /src/
│   ├── /components/
│   │   ├── AgeCard.tsx     # Shareable glassmorphism PNG card component
│   │   ├── AnalyticsDashboard.tsx # Interactive Chart.js visualizer
│   │   ├── FAQSection.tsx  # Animated searchable accordion section
│   │   └── Navbar.tsx      # Interactive theme-adaptive head bar
│   ├── /utils/
│   │   └── ageCalculator.ts # Pure mathematical date arithmetic library
│   ├── App.tsx             # Primary container, router and modal coordinator
│   ├── index.css           # Global typography and theme animation layer
│   ├── main.tsx            # Main application bootstrap root
│   └── types.ts            # Global TypeScript definitions
├── .env.example            # Environment variables placeholder
├── package.json            # Node script manager and dependencies
├── server.ts               # Production-grade Express backend API server
├── tsconfig.json           # TypeScript compilation config
└── vite.config.ts          # Vite build environment settings
```

---

## 🔌 Backend APIs

The Express API server (`server.ts`) exposes the following endpoints:

### 1. Generate Google Auth URL
- **Endpoint:** `/api/auth/url`
- **Method:** `GET`
- **Response:**
  ```json
  {
    "url": "https://accounts.google.com/o/oauth2/v2/auth?client_id=...",
    "configured": true
  }
  ```
  Generates and returns the secure Google login authorization URL containing the specific scopes (`profile`, `email`, `openid`) and the dynamic environment redirect URI.

### 2. Google Sign-In Callback
- **Endpoint:** `/auth/callback`
- **Method:** `GET`
- **Query Params:** `code`, `error` (provided by Google)
- **Behavior:** Completes the server-side code-to-token authorization exchange, polls the Google UserInfo endpoint, and safely communicates the user profile data back to the primary React browser tab via standard cross-origin `postMessage` protocol before closing itself.

---

## 🔑 Google OAuth Configuration Guide

To activate real Google Sign-In, follow these steps to register your credential secrets:

1. **Visit the Google Cloud Console**
   - Go to [Google Cloud Console](https://console.cloud.google.com/).
   - Click "Create Project" or select an existing project.

2. **Configure OAuth Consent Screen**
   - Search for "OAuth consent screen" in the search bar.
   - Choose **External** user type and fill out your application name (e.g., `AgeWise`) and support email.
   - Add the scopes: `.../auth/userinfo.profile`, `.../auth/userinfo.email`, and `openid`.

3. **Register Credentials & Callback URLs**
   - Go to the **Credentials** tab on the left menu.
   - Click **Create Credentials** -> **OAuth Client ID**.
   - Select **Web Application** as the application type.
   - Add the following exact callback URLs under **Authorized Redirect URIs**:
     - *Development:* `https://ais-dev-zmbwxrmmagm6pkm4qakjyi-441956088504.asia-southeast1.run.app/auth/callback`
     - *Production/Shared:* `https://ais-pre-zmbwxrmmagm6pkm4qakjyi-441956088504.asia-southeast1.run.app/auth/callback`

4. **Inject Environment Secrets**
   - Retrieve the resulting **Client ID** and **Client Secret**.
   - Inject them as secrets inside the AI Studio **Secrets** panel (lower-left gear icon):
     - Key: `GOOGLE_CLIENT_ID`
     - Key: `GOOGLE_CLIENT_SECRET`

---

## 💻 Local Setup & Execution Instructions

Follow these instructions to run the application locally outside of the container:

1. **Clone the code & Navigate to root:**
   ```bash
   cd agewise-calculator
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Setup environment parameters:**
   Create a `.env` file based on `.env.example`:
   ```env
   GOOGLE_CLIENT_ID="your_google_client_id.apps.googleusercontent.com"
   GOOGLE_CLIENT_SECRET="your_google_client_secret"
   APP_URL="http://localhost:3000"
   ```

4. **Run Development Server:**
   ```bash
   npm run dev
   ```
   *The Express server and Vite development bundler will load concurrently on port 3000.*

5. **Build and Run Production Bundle:**
   ```bash
   # Compiles frontend assets and bundles server code to CJS format
   npm run build
   
   # Launches compiled Express production server
   npm run start
   ```
