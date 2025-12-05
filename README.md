# Campus Events RSVP System

A modern web application for managing campus events and RSVPs, built with React, React Query, Redux Toolkit, and json-server.

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Installation

1. **Extract the zip file** to a folder on your computer

2. **Open Command Prompt/Terminal** and navigate to the project folder:
   ```bash
   cd "path/to/project/folder"
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the backend server** (in one terminal window):
   ```bash
   npm run server
   ```
   You should see: `Server is running on http://localhost:5175`

5. **Start the frontend server** (in a NEW terminal window):
   ```bash
   npm run dev
   ```
   You should see: `Local: http://localhost:5173/`

6. **Open your browser** and go to: `http://localhost:5173`

## 📖 Detailed Setup Guide

For complete step-by-step instructions, see **[SETUP_GUIDE.md](./SETUP_GUIDE.md)**

## ✨ Features

- ✅ Browse and search events
- ✅ View event details
- ✅ RSVP to events (Yes/No/Waitlist)
- ✅ View your RSVPs
- ✅ User authentication
- ✅ Protected routes
- ✅ Light/Dark theme toggle
- ✅ Real-time seat availability
- ✅ Error handling for full events

## 🏗️ Tech Stack

- **React 18** - UI framework
- **React Router v6+** - Routing
- **React Query v5** - Data fetching & caching
- **Redux Toolkit** - State management
- **Axios** - HTTP client
- **Yup** - Form validation
- **json-server** - Mock REST API
- **Express** - Backend server
- **Tailwind CSS** - Styling

## 📁 Project Structure

```
├── src/
│   ├── api/           # API functions (Axios)
│   ├── components/    # Reusable UI components
│   ├── hooks/         # Custom React hooks
│   ├── pages/         # Main pages/screens
│   ├── store/         # Redux state management
│   ├── App.jsx        # Main app component
│   └── main.jsx       # Entry point
├── server.cjs         # Backend server
├── db.json            # Database (JSON)
└── package.json       # Dependencies
```

## 🎯 API Endpoints

- `GET /events` - List all events (supports `?search=query`)
- `GET /events/:id` - Get event details
- `GET /users/:userId/rsvps` - Get user's RSVPs
- `POST /rsvps` - Create/update RSVP
- `PATCH /rsvps/:id` - Update RSVP status

## 🔑 Custom Hooks

- `useEvents(params)` - Fetch event list
- `useEvent(id)` - Fetch single event
- `useRsvpMutation(userId)` - Handle RSVP actions
- `useUserRsvps(userId)` - Fetch user's RSVPs

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run server` - Start backend API server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint

## 🐛 Troubleshooting

See **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** for detailed troubleshooting steps.

Common issues:
- Make sure Node.js is installed
- Run `npm install` before starting
- Keep both servers running (backend + frontend)
- Check that ports 5173 and 5175 are available

## 📚 Learn More

For a complete explanation of how everything works, see **[SETUP_GUIDE.md](./SETUP_GUIDE.md)**

---

**Note:** This application runs locally on your machine. Both servers must be running for the app to work.
"# CAMPUS_HANGOUTS" 
