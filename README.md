# Socket.io Performance Monitor

A real-time performance monitoring application using Socket.io, React, and Node.js. This app tracks CPU load, memory usage, and other system stats from multiple node clients.

## Project Structure

- **/server**: The backend Socket.io server that acts as a bridge.
- **/react-app**: The frontend dashboard to visualize performance data.
- **/nodeClient**: A script that runs on target machines to collect and send stats to the server.

## Local Setup

### 1. Server

```bash
cd server
npm install
# Create .env with proper values (see below)
node servers.js
```

### 2. React App (Dashboard)

```bash
cd react-app
npm install
# Create .env with proper values (see below)
npm start
```

Runs on `http://localhost:3001` by default.

### 3. Node Client (Worker)

```bash
cd nodeClient
npm install
# Create .env with proper values (see below)
node index.js
```

## Environment Variables (.env)

Create a `.env` file in each directory:

**server/.env**

```env
PORT=3000
CLIENT_URL=http://localhost:3001
NODE_CLIENT_TOKEN=secure-node-token-123
REACT_CLIENT_TOKEN=secure-react-token-456
```

**react-app/.env**

```env
REACT_APP_SERVER_URL=http://localhost:3000
REACT_APP_AUTH_TOKEN=secure-react-token-456
```

**nodeClient/.env**

```env
SERVER_URL=http://localhost:3000
AUTH_TOKEN=secure-node-token-123
```

## Deployment on Render.com

### Backend (Web Service)

1.  Root Directory: `server`
2.  Start Command: `node servers.js`
3.  Add env vars: `PORT=10000`, `NODE_CLIENT_TOKEN`, `REACT_CLIENT_TOKEN`, `CLIENT_URL` (your react app url).

### Frontend (Static Site)

1.  Root Directory: `react-app`
2.  Build Command: `npm install && npm run build`
3.  Publish Directory: `build`
4.  Add env vars: `REACT_APP_SERVER_URL` (your server url), `REACT_APP_AUTH_TOKEN`.

### Node Client (Background Worker - Optional)

1.  Root Directory: `nodeClient`
2.  Start Command: `node index.js`
3.  Add env vars: `SERVER_URL` (your server url), `AUTH_TOKEN`.
