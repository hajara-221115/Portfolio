# Premium Full-Stack Personal Portfolio Website

A modern, highly responsive, full-stack developer portfolio website. Built with React.js on the frontend and Node.js, Express.js, and MongoDB on the backend. Featuring custom animations, light/dark mode toggling, tech-stack progress indicators, project filtering, and a functional contact form.

---

## 🚀 Features

- **Responsive Landing Page**: Sleek typography, profile avatar with neon glowing ring, custom typewriter effect, download resume trigger, and active social icons.
- **Academic Timeline**: Structured chronological display of education history and objectives.
- **Interactive Skills Section**: Beautiful layout with animated progress indicators and custom tech-specific accent glow rings.
- **Filtered Project Cards**: Dynamically loads project previews from MongoDB and filters them in real-time by tag category.
- **Validated Contact Form**: Full form validation with real-time feedback and dynamic toast status notifications.
- **Dark/Light Mode**: Smooth global variables transition and local storage persistence.
- **Scroll-to-Top Button**: Clean floating navigation helper.

---

## 🛠️ Tech Stack

- **Frontend**: React.js, Vite, Vanilla CSS Variables
- **Backend**: Node.js, Express.js (MVC Pattern)
- **Database**: MongoDB (Mongoose Schema)
- **Tooling**: Git, dotenv, CORS

---

## 📂 Project Structure

```text
personal-portfolio/
│
├── frontend/
│   ├── public/             # Static assets, mock projects, and resume download
│   ├── src/
│   │   ├── components/     # Custom React components (Hero, About, Projects, etc.)
│   │   ├── services/       # API integration using fetch
│   │   ├── App.jsx         # App routing and theme state
│   │   ├── index.css       # Global styles and design tokens
│   │   └── main.jsx        # Mount file
│   └── package.json
│
├── backend/
│   ├── controllers/        # Express CRUD controller handlers
│   ├── models/             # Mongoose Schemas (Project, Contact)
│   ├── routes/             # Express routes (api/projects, api/contact)
│   ├── config/             # DB connection helpers
│   ├── middleware/         # Global error handling
│   ├── server.js           # Server startup and auto-seeding logic
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js installed (v18+ recommended)
- MongoDB installed locally OR MongoDB Atlas account URI

### 1. Database & Backend Setup
Navigate into the `backend` folder and follow these steps:

1. Create a `.env` file inside `backend/` with the following variables:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/portfolio
   NODE_ENV=development
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the backend:
   ```bash
   # Production mode
   npm start
   
   # Development mode (runs nodemon)
   npm run dev
   ```

*Note: The database automatically seeds default projects on first startup if the collection is empty.*

---

### 2. Frontend Setup
Navigate into the `frontend` folder and follow these steps:

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run development server:
   ```bash
   npm run dev
   ```
3. Access the website at: `http://localhost:5173`

---

## 🔌 API Endpoints

### Projects API
- `GET /api/projects` - Retrieves all portfolio projects
- `GET /api/projects/:id` - Retrieves a single project details by ID
- `POST /api/projects` - Creates a new project in the collection
- `PUT /api/projects/:id` - Updates project details by ID
- `DELETE /api/projects/:id` - Removes project from the collection

### Contact Form API
- `POST /api/contact` - Submits a contact message from the frontend form
- `GET /api/contact` - Retrieves all messages (for administrative review)

---

## 🌐 Deployment Guide

### Backend on Render
1. Create a new Web Service on Render.
2. Link your Git repository.
3. Configure the settings:
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Environment Variables**: Add `MONGO_URI` (pointing to your Atlas cluster connection string) and `PORT=5000`.

### Frontend on Vercel/Netlify
1. Build the production files:
   ```bash
   npm run build
   ```
2. Deploy the generated `dist/` directory to Vercel or Netlify.
3. In settings, set the environment variable:
   - `VITE_API_URL` to point to your deployed backend address (e.g. `https://your-backend.onrender.com/api`).
