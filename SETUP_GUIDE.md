# Complete Setup Guide - Campus Events RSVP System

## 📋 Table of Contents
1. [What is This Application?](#what-is-this-application)
2. [What You Need to Install](#what-you-need-to-install)
3. [Step-by-Step Setup Instructions](#step-by-step-setup-instructions)
4. [How to Run the Application](#how-to-run-the-application)
5. [What Was Implemented](#what-was-implemented)
6. [How Everything Works](#how-everything-works)
7. [Troubleshooting](#troubleshooting)

---

## 🎯 What is This Application?

This is a **Campus Events RSVP System** - a web application where students can:
- Browse upcoming campus events
- Search for events
- View event details (date, time, location, available seats)
- RSVP to events (Yes/No/Waitlist)
- View all their RSVPs in one place
- Sign in with their name and email

**Think of it like:** A simple event management website where students can see events and tell organizers if they're coming.

---

## 💻 What You Need to Install

### 1. Node.js (Required)
**What is it?** Node.js is a runtime that allows you to run JavaScript on your computer. It's needed to run the application.

**How to Install:**
1. Go to: https://nodejs.org/
2. Download the **LTS version** (recommended for most users)
3. Run the installer
4. Follow the installation wizard (click "Next" through all steps)
5. **Important:** Make sure to check the box that says "Add to PATH" during installation
6. Restart your computer after installation

**How to Verify Installation:**
1. Open **Command Prompt** (Windows) or **Terminal** (Mac/Linux)
   - Windows: Press `Win + R`, type `cmd`, press Enter
   - Mac: Press `Cmd + Space`, type `Terminal`, press Enter
2. Type: `node --version`
3. You should see something like: `v18.x.x` or `v20.x.x`
4. Type: `npm --version`
5. You should see something like: `9.x.x` or `10.x.x`

If both commands show version numbers, you're good to go! ✅

---

## 📦 Step-by-Step Setup Instructions

### Step 1: Extract the Zip File
1. Find the zip file you received
2. Right-click on it
3. Select "Extract All..." or "Extract Here"
4. Choose a location (like `Desktop` or `Documents`)
5. Click "Extract"
6. You should now see a folder (probably named "Movie Booking System" or similar)

### Step 2: Open the Project Folder
1. Navigate to the extracted folder
2. Double-click to open it
3. You should see files like:
   - `package.json`
   - `server.cjs`
   - `db.json`
   - `src` folder
   - `node_modules` folder (might not exist yet - that's okay)

### Step 3: Install Dependencies
**What are dependencies?** These are code libraries that the application needs to work. Think of them as tools the application uses.

**How to Install:**
1. Open **Command Prompt** or **Terminal** (as explained above)
2. Navigate to the project folder:
   - Type: `cd ` (with a space after cd)
   - Drag and drop the project folder into the Command Prompt/Terminal window
   - Press Enter
   
   **OR** manually type:
   ```
   cd "C:\Users\YourName\Desktop\Movie Booking System"
   ```
   (Replace with your actual folder path)

3. Install dependencies by typing:
   ```
   npm install
   ```
4. Press Enter
5. Wait for installation to complete (this may take 2-5 minutes)
6. You should see messages like "added X packages" and "found 0 vulnerabilities"

**What happened?** npm downloaded all the required code libraries into a `node_modules` folder.

---

## 🚀 How to Run the Application

The application needs **TWO servers** to run:
1. **Backend Server** (API) - Handles data and requests
2. **Frontend Server** (Web App) - The user interface

### Option 1: Run Both Servers (Recommended)

You need to open **TWO separate Command Prompt/Terminal windows**.

#### Window 1: Start the Backend Server
1. Open Command Prompt/Terminal
2. Navigate to the project folder (as in Step 3 above)
3. Type:
   ```
   npm run server
   ```
4. Press Enter
5. You should see: `Server is running on http://localhost:5175`
6. **Keep this window open** - don't close it!

#### Window 2: Start the Frontend Server
1. Open a **NEW** Command Prompt/Terminal window
2. Navigate to the project folder again
3. Type:
   ```
   npm run dev
   ```
4. Press Enter
5. You should see something like:
   ```
   VITE v5.x.x  ready in xxx ms
   ➜  Local:   http://localhost:5173/
   ```
6. **Keep this window open too!**

### Option 2: Using a Single Terminal (Advanced)

If you're comfortable with terminal commands, you can run both in one window using background processes, but Option 1 is easier for beginners.

---

## 🌐 Accessing the Application

Once both servers are running:

1. Open your web browser (Chrome, Firefox, Edge, etc.)
2. Go to: `http://localhost:5173`
3. You should see the **Campus Events** homepage!

**Note:** 
- The application runs on your computer only (localhost)
- It won't work if you close the Command Prompt windows
- Port 5173 is for the web app
- Port 5175 is for the API (you don't need to open this in browser)

---

## 🏗️ What Was Implemented

### 1. **Pages (Screens)**
- **Home Page** (`/`) - Lists all events with search and pagination
- **Event Details Page** (`/events/:id`) - Shows full event information with RSVP buttons
- **My Responses Page** (`/me/rsvps`) - Shows all your RSVPs (requires sign-in)
- **Sign In Page** (`/signin`) - Simple form to enter name and email
- **Not Found Page** (`*`) - Shows when you visit a page that doesn't exist

### 2. **API Endpoints (Backend)**
- `GET /events` - Get list of all events (supports search)
- `GET /events/:id` - Get details of a specific event
- `GET /users/:userId/rsvps` - Get all RSVPs for a user
- `POST /rsvps` - Create a new RSVP
- `PATCH /rsvps/:id` - Update an existing RSVP

### 3. **Custom Hooks (Reusable Code)**
- `useEvents()` - Fetches list of events
- `useEvent(id)` - Fetches a single event
- `useRsvpMutation()` - Handles RSVP actions (Yes/No/Waitlist)
- `useUserRsvps()` - Fetches user's RSVPs

### 4. **Features**
- ✅ Event listing with search
- ✅ Pagination (showing 10 events per page)
- ✅ Event details with full information
- ✅ RSVP system (Yes/No/Waitlist)
- ✅ User authentication (fake - just stores in browser)
- ✅ Protected routes (My Responses requires sign-in)
- ✅ Error handling (shows messages when things go wrong)
- ✅ Loading states (shows "Loading..." while fetching data)
- ✅ Theme toggle (light/dark mode)
- ✅ Form validation (checks if email is valid, name is required)

---

## 🔄 How Everything Works (End-to-End)

### Architecture Overview

```
┌─────────────────┐
│   Web Browser   │  ← You interact here
│  (localhost:5173)│
└────────┬────────┘
         │
         │ HTTP Requests
         │
┌────────▼────────┐
│  React App     │  ← Frontend (User Interface)
│  (Vite Server)  │
└────────┬────────┘
         │
         │ API Calls (Axios)
         │
┌────────▼────────┐
│  Express Server │  ← Backend (API)
│ (localhost:5175)│
└────────┬────────┘
         │
         │ Reads/Writes
         │
┌────────▼────────┐
│   db.json       │  ← Database (JSON file)
└─────────────────┘
```

### Data Flow Example: RSVPing to an Event

1. **User clicks "Yes" button** on Event Details page
2. **React checks** if user is signed in
   - If not signed in → Redirects to Sign In page
   - If signed in → Continues
3. **useRsvpMutation hook** sends POST request to `/rsvps` endpoint
4. **Backend server** receives the request:
   - Checks if event exists
   - Checks if event is full (if RSVP is "yes")
   - If full → Returns 409 error
   - If not full → Creates/updates RSVP in `db.json`
   - Updates `seatsRemaining` count
5. **Backend sends response** back to frontend
6. **React Query invalidates** related queries (refreshes event data)
7. **UI updates** automatically:
   - Event details show new seat count
   - My Responses page shows new RSVP
   - Success message appears

### Technology Stack Explained

| Technology | What It Does | Where It's Used |
|------------|--------------|-----------------|
| **React** | Creates the user interface (buttons, forms, pages) | All `.jsx` files in `src/pages/` and `src/components/` |
| **React Router** | Handles navigation between pages | `src/App.jsx` - defines routes |
| **React Query** | Manages data fetching and caching | `src/hooks/` - all custom hooks use it |
| **Redux Toolkit** | Stores global state (user, theme) | `src/store/` - auth and UI state |
| **Axios** | Makes HTTP requests to the API | `src/api/` - all API functions |
| **Yup** | Validates form inputs | `src/pages/SignIn.jsx` - email/name validation |
| **json-server** | Creates a fake REST API | `server.cjs` - serves data from `db.json` |
| **Express** | Web server framework | `server.cjs` - handles API endpoints |
| **Tailwind CSS** | Styling (colors, spacing, layout) | All component files |

### File Structure

```
Movie Booking System/
│
├── db.json                 ← Database (events, rsvps, users)
├── server.cjs              ← Backend server (API)
├── package.json            ← Project configuration & dependencies
│
└── src/                    ← Frontend code
    ├── api/                ← API functions (Axios calls)
    │   ├── axiosClient.js
    │   ├── events.js
    │   └── rsvps.js
    │
    ├── components/         ← Reusable UI components
    │   ├── EventCard.jsx
    │   ├── Layout.jsx
    │   ├── ProtectedRoute.jsx
    │   └── ...
    │
    ├── hooks/              ← Custom React hooks
    │   ├── useEvents.js
    │   ├── useEvent.js
    │   ├── useRsvpMutation.js
    │   └── useUserRsvps.js
    │
    ├── pages/               ← Main pages/screens
    │   ├── Home.jsx
    │   ├── EventDetails.jsx
    │   ├── MyResponses.jsx
    │   ├── SignIn.jsx
    │   └── NotFound.jsx
    │
    ├── store/               ← Redux state management
    │   ├── authSlice.js     (user authentication)
    │   ├── uiSlice.js       (theme)
    │   └── index.js
    │
    ├── App.jsx               ← Main app component (routes)
    └── main.jsx              ← Entry point
```

### How Each Feature Works

#### 1. **Home Page - Event Listing**
- `Home.jsx` uses `useEvents()` hook
- Hook calls `getEvents()` from `api/events.js`
- Axios sends GET request to `http://localhost:5175/events`
- Server reads `db.json` and returns events
- React Query caches the data
- Events are displayed in `EventCard` components
- Search filters events client-side
- Pagination shows 10 events per page

#### 2. **Event Details Page**
- User clicks an event card
- Router navigates to `/events/:id`
- `EventDetails.jsx` uses `useEvent(id)` hook
- Fetches single event from API
- Displays all event information
- Shows RSVP buttons (Yes/No/Waitlist)
- If user not signed in, shows message

#### 3. **RSVP Functionality**
- User clicks "Yes", "No", or "Waitlist"
- `handleRsvp()` function is called
- Checks if user is signed in (from Redux store)
- Calls `rsvpMutation.mutateAsync()` with status
- `useRsvpMutation` hook sends POST to `/rsvps`
- Server processes request:
  - Checks if event is full (for "yes" status)
  - Returns 409 error if full
  - Otherwise creates/updates RSVP
  - Updates seat count
- On success, React Query invalidates queries
- UI automatically refreshes

#### 4. **Sign In**
- User enters name and email
- Yup validates the inputs
- On submit, creates user object
- Dispatches `signIn()` action to Redux
- User stored in `authSlice`
- Redirects to previous page or home

#### 5. **My Responses Page**
- Protected route - checks Redux for user
- If no user → redirects to `/signin`
- If user exists → uses `useUserRsvps(userId)` hook
- Fetches RSVPs from `/users/:userId/rsvps`
- Server joins RSVP data with event data
- Displays all user's RSVPs with status badges

#### 6. **Error Handling**
- If event is full and user tries "Yes":
  - Server returns 409 status
  - Frontend catches error
  - Shows error message
  - Waitlist button becomes visible
- Network errors show friendly messages
- Loading states prevent multiple clicks

---

## 🛠️ Troubleshooting

### Problem: "node is not recognized"
**Solution:** Node.js is not installed or not in PATH
- Reinstall Node.js from nodejs.org
- Make sure to check "Add to PATH" during installation
- Restart your computer

### Problem: "npm is not recognized"
**Solution:** npm comes with Node.js
- Reinstall Node.js
- Restart computer

### Problem: "Cannot find module 'json-server'"
**Solution:** Dependencies not installed
- Run `npm install` in the project folder
- Wait for it to complete

### Problem: "Port 5175 already in use"
**Solution:** Another application is using that port
- Close other applications
- Or change PORT in `server.cjs` to a different number (like 5176)

### Problem: "Port 5173 already in use"
**Solution:** Another Vite server is running
- Close other terminal windows
- Or Vite will automatically use the next available port

### Problem: "Cannot GET /events"
**Solution:** Backend server not running
- Make sure you ran `npm run server` in a separate window
- Check that it says "Server is running on http://localhost:5175"

### Problem: Page shows "Loading..." forever
**Solution:** Backend server not running or wrong URL
- Check backend server is running
- Check browser console for errors (F12)
- Verify API URL in `src/api/axiosClient.js`

### Problem: "Failed to fetch" error
**Solution:** CORS or connection issue
- Make sure backend server is running
- Check both servers are running
- Try refreshing the page

---

## 📝 Quick Reference Commands

```bash
# Navigate to project folder
cd "path/to/project/folder"

# Install dependencies (do this first, only once)
npm install

# Start backend server (Window 1)
npm run server

# Start frontend server (Window 2)
npm run dev

# Stop servers
# Press Ctrl + C in each terminal window
```

---

## ✅ Checklist Before Running

- [ ] Node.js installed (verify with `node --version`)
- [ ] npm installed (verify with `npm --version`)
- [ ] Project folder extracted from zip
- [ ] Dependencies installed (`npm install` completed)
- [ ] Two terminal windows ready
- [ ] Backend server running (`npm run server`)
- [ ] Frontend server running (`npm run dev`)
- [ ] Browser open to `http://localhost:5173`

---

## 🎓 Understanding the Code (Optional)

If you want to understand the code better:

1. **Start with:** `src/App.jsx` - See how routes are defined
2. **Then look at:** `src/pages/Home.jsx` - See how a page works
3. **Check:** `src/hooks/useEvents.js` - See how data is fetched
4. **Review:** `src/api/events.js` - See how API calls are made
5. **Examine:** `server.cjs` - See how the backend handles requests

---

## 📞 Need Help?

If you encounter issues:
1. Check the Troubleshooting section above
2. Make sure both servers are running
3. Check browser console (F12) for errors
4. Verify Node.js and npm are installed correctly
5. Try restarting both servers

---

## 🎉 You're All Set!

Once both servers are running and you can access `http://localhost:5173`, you're ready to use the application!

**Remember:**
- Keep both terminal windows open while using the app
- The app only works on your computer (localhost)
- Data is stored in `db.json` file
- Closing the terminal windows stops the servers

Happy coding! 🚀

