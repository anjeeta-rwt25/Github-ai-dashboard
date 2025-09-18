# 💻 GitHub AI Assistant Dashboard

A React-based GitHub dashboard with an AI assistant that provides actionable suggestions to improve your GitHub profile.  
The AI assistant uses Google Gemini (or OpenAI if configured) to analyze your repositories, code quality, collaboration potential, and overall profile impact.

---

# ✨ Features

- **📊 GitHub Profile Analysis**
  - View followers, following, and public repositories
  - Most active and most popular repositories
  - Repository quality checks (README, license, last push)

- **🤖 AI-Powered Suggestions**
  - Analyze GitHub profile and repos
  - Provides actionable suggestions in categories:
    - ✅ Code Quality
    - 📂 Repository Visibility
    - 🤝 Collaboration Potential
    - 🌍 Overall GitHub Profile
  - Summarize suggestions into short bullet points

- **💬 Chat Assistant**
  - Ask questions about your GitHub profile or coding practices
  - Get intelligent replies powered by Google Gemini AI
  - Supports auto-scroll to latest messages

- **🎨 Interactive UI**
  - Language breakdown charts (Pie chart visualization)
  - Attractive, responsive design
  - Floating AI chat button with collapsible interface

---
# Folder Structure

📦 project-root
├─ 📁 backend               (Backend server & AI logic)
│  ├─ 📁 src
│  │  ├─ 📁 routes
│  │  │  ├─ ai.js           # AI suggestion & summary endpoints
│  │  │  ├─ auth.js         # GitHub OAuth routes
│  │  │  └─ github.js       # GitHub API routes
│  │  ├─ 📁 services
│  │  │  └─ githubOAuth.js  # GitHub OAuth logic
│  │  ├─ passportconfig.js  # Passport.js config for auth
│  │  └─ App.js             # Express server setup
│  ├─ app.py                 # Python helper/test script
│  ├─ main.py                # Optional Python script
│  ├─ index.js               # Backend entry point
│  ├─ .env                   # Environment variables
│  ├─ package.json           # Node.js dependencies & scripts
│  ├─ requirements.txt       # Python dependencies
│  └─ utils.py               # Backend helper functions
│
├─ 📁 frontend              (React frontend with Tailwind CSS)
│  ├─ 📁 src
│  │  ├─ 📁 components
│  │  │  ├─ chatassistant.jsx # Floating AI chat bot
│  │  │  ├─ errorboundary.jsx # Catches frontend errors
│  │  │  ├─ navbar.jsx        # Navigation bar
│  │  │  ├─ repostats.jsx     # Repository statistics display
│  │  │  └─ suggestions.jsx   # AI suggestions display
│  │  ├─ 📁 pages
│  │  │  ├─ Dashboard.jsx     # Main dashboard page
│  │  │  ├─ features.jsx      # Features page
│  │  │  ├─ home.jsx          # Home page
│  │  │  ├─ landing.jsx       # Landing page
│  │  │  └─ login.jsx         # Login page
│  │  ├─ firebase.jsx         # Firebase configuration (optional)
│  │  ├─ app.jsx              # Root React component
│  │  ├─ index.jsx            # React entry point
│  │  └─ main.jsx             # React app bootstrap
│  ├─ index.html              # Main HTML template
│  ├─ package.json            # Frontend dependencies & scripts
│  ├─ tailwind.config.js      # Tailwind CSS config
│  ├─ viteconfig.js           # Vite bundler config
│  └─ index.css               # Global CSS
│
└─ README.md                  # Project overview & setup instructions


# 🛠 Tech Stack

- **Frontend**: React, HTML, CSS, Recharts
- **Backend**: Node.js, Express
- **AI**: Google Generative AI (Gemini) or OpenAI (optional)
- **APIs**: GitHub REST API
- **Authentication**: GitHub OAuth (via access token)

---

# ⚡ Setup Instructions

1. **Clone the repository**

```bash
git clone https://github.com/anjeeta-rwt25/Github-ai-dashboard.git
cd Github-ai-dashboard

Install dependencies

# Backend
- cd backend
- npm install                #Install Node.js dependencies

- (Optional) Install Python dependencies:
pip install -r requirements.txt

** Environment Variables
- Create a .env file in the backend root with:

 GEMINI_API_KEY=your_google_generative_ai_key
 GITHUB_CLIENT_ID=your_github_client_id
 GITHUB_CLIENT_SECRET=your_github_client_secret

# Frontend
cd ../frontend
npm install                  #Install Node.js dependencies

Start the servers

# Backend
cd backend
npm start

# Frontend
cd frontend
npm start


The frontend will run on http://localhost:3000 by default.

** Usage

- Login with your GitHub account
- Click Analyze Profile to fetch AI suggestions
- Use the floating 💬 Chat Assistant to ask any GitHub or coding-related questions
- Summarize suggestions using the Summarize Suggestions button

** Notes

- Free-tier AI quota may limit continuous usage. You can switch to a paid plan or OpenAI key for more requests.
- Keep .env files secret; never push your API keys to GitHub.
- Auto-scroll ensures the latest message in the chat is visible automatically.

# LICENSE
Licensed under the MIT License
