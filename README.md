# Collaborative Code Editor

CollaborativeEditor is a real-time collaborative code editor built with Monaco Editor, Yjs, Socket.IO, and React. Multiple users can join with usernames and edit the same document live.

## Features

- Real-time collaborative editing using Yjs CRDTs.
- Monaco Editor integration for a code-editor experience.
- Socket.IO backend provider for syncing document updates.
- User join screen with username stored in the URL query.
- Live awareness/user list showing connected collaborators.
- Express backend serving the production frontend build.
- Health check endpoint and Content Security Policy configuration.

## Tech Stack

React, Vite, Monaco Editor, Yjs, y-monaco, y-socket.io, Socket.IO, Express

## How to Run

1. Install frontend dependencies:
   cd Frontend
   npm install
   Install backend dependencies:
   cd ../Backend
   npm install
   Start the backend sync server:
   npm start
   In another terminal, start the frontend:
   cd ../Frontend
   npm run dev

# Collaborative Editor

A small code editor that lets people in the same room edit the same document at the same time.

## Start the app on Windows

Open two terminals in VS Code.

In terminal 1, start the backend:

```powershell
Set-Location "C:\Users\KSonak\WebDev\CollaborativeEditor\Backend"
npm start
```

In terminal 2, start the frontend:

```powershell
Set-Location "C:\Users\KSonak\WebDev\CollaborativeEditor\Frontend"
npm run dev
```

Open the address printed by Vite (usually `http://localhost:5173`) in your browser. Enter a username. Open the same address in another tab and enter a different username to try editing together.

Keep both terminals running while you use the app. The backend serves the real-time connection and the frontend provides the page and editor.

## How the pieces fit together

1. `Frontend/src/App/App.jsx` asks for a username and displays the editor and connected users.
2. Monaco is the code editor shown on screen.
3. Yjs keeps a shared document and combines edits made by different people.
4. `y-socket.io` sends those changes through Socket.IO to the backend.
5. `Backend/server.js` runs the HTTP and Socket.IO server on port 3000 and serves the built frontend from `Backend/public`.

All clients currently join the room named `monaco`, so they edit the same shared document. The document lives in the running server's memory; restarting the backend clears it. Usernames and the document are not saved to a database.

## Folder guide

- `Frontend/src/App/App.jsx`: main page, username form, user list, and editor wiring.
- `Frontend/src/App/monacoSetup.js`: loads Monaco's language workers so editor features work in the browser.
- `Frontend/src/App/App.css`: Tailwind CSS entry point.
- `Frontend/vite.config.js`: frontend development server settings and production build output.
- `Backend/server.js`: HTTP server, static file serving, health endpoint, and Socket.IO/Yjs setup.
- `Backend/public`: built frontend files served by the backend. `npm run build` in `Frontend` replaces these files.
- `dockerfile`: builds the frontend and backend into one container image.

## Useful commands

Build the frontend into `Backend/public`:

```powershell
Set-Location "C:\Users\KSonak\WebDev\CollaborativeEditor\Frontend"
npm run build
```

Check that the backend is responding while it is running:

```powershell
Invoke-RestMethod http://localhost:3000/health
```

The backend's `npm start` serves the built files in `Backend/public`. For development, use Vite (`npm run dev`) in one terminal and the backend (`npm start`) in another.

## Current limitations

- The frontend connects to `http://localhost:3000`, so this setup is intended for use on one computer. Other computers cannot use their own `localhost` to reach your server.
- There is one shared room, with no room picker or private documents.
- Edits are kept in memory and disappear when the backend stops.
- The app currently asks for a display name but does not have accounts or sign-in.
