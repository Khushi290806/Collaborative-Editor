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
