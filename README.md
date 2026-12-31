<div align="center">

<img src="docs/assets/gopratle-connect-icon.svg" alt="GoPratle Connect premium app icon" width="112" />

# GoPratle Connect

### Real-time conversations. One link away.

A full-stack video meeting application for groups of up to five, featuring a polished meeting lobby, shareable room links, a pre-join camera and microphone check, device selection, live audio/video, screen sharing and in-call chat.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Open%20App-14B8A6?style=for-the-badge&logo=vercel&logoColor=white)](https://gopratle-connect.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Source%20Code-181717?style=for-the-badge&logo=github)](https://github.com/aman07052005/gopratle-connect)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

</div>

---

## Overview

**GoPratle Connect** makes it easy to start a private video meeting with up to five participants. A host creates a room, shares its invite URL, and guests join through the link or room code. Before entering, each participant can check their camera and microphone, select available devices, and preview their camera locally. The meeting interface then provides LiveKit-powered audio/video and essential collaboration controls.

The project combines a React frontend, an Express API, MongoDB persistence, LiveKit-powered real-time media and Socket.IO communication.

## Product Preview

<div align="center">

### Meeting Lobby

<img src="docs/screenshots/homepage.png" alt="GoPratle Connect meeting lobby" width="100%"/>

*A branded meeting lobby to create a room or join with an invitation link or room code.*

### Live Meeting Room

<img src="docs/screenshots/meeting-room.png" alt="GoPratle Connect live meeting room with participant video areas anonymized" width="100%"/>

*Live meeting interface with participant tiles and in-call controls. Participant video has been blurred for privacy.*

### Pre-Join Device Check

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/pre-join-device-check.webp" alt="GoPratle Connect pre-join screen with local camera preview enabled" width="100%" />
      <strong>Camera enabled</strong>
      <br />
      <sub>Preview your camera, choose your input devices, and check your setup before joining.</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/pre-join-camera-off.webp" alt="GoPratle Connect pre-join screen with camera disabled and microphone enabled" width="100%" />
      <strong>Camera disabled</strong>
      <br />
      <sub>Turn the camera off while keeping the microphone ready for the meeting.</sub>
    </td>
  </tr>
</table>

*The pre-join preview is local to the participant's browser. The meeting media session begins after joining.*

</div>

## Features

| Feature | Description |
|---|---|
| **Create a meeting** | Generate a unique meeting room from the landing page. |
| **Invite links** | Share a room URL so up to five participants can join. |
| **Join a meeting** | Join with an invitation URL or room code, subject to the five-participant room limit. |
| **Real-time audio & video** | LiveKit-powered group video rooms for up to five participants. |
| **Microphone controls** | Mute and unmute during a call. |
| **Camera controls** | Enable or disable the camera. |
| **Screen sharing** | Share your screen during a meeting. |
| **In-call chat** | Access chat from the meeting interface. |
| **Responsive interface** | Dedicated lobby, invite and meeting-room experiences. |
| **Pre-join device check** | Preview your camera locally before entering a meeting. |
| **Camera and microphone selection** | Choose an available camera and microphone from the pre-join screen. |
| **Device toggles** | Turn camera and microphone on or off before joining. |
| **Branded loading states** | Consistent GoPratle Connect loading screens while creating a room and connecting to LiveKit. |
| **Privacy-aware preview** | The pre-join camera preview is local and is not shared with meeting participants until you join. |

## Pre-Meeting Experience

The invitation screen includes a device check before a participant enters the room:

- **Camera preview:** Start a local camera preview to check framing and lighting.
- **Device selection:** Choose from cameras and microphones exposed by the browser.
- **Quick controls:** Toggle camera and microphone before joining.
- **Permission feedback:** Clear guidance is shown when browser permissions are blocked or a device is unavailable.
- **Private by design:** The preview stream stays in the browser and is stopped when the pre-join screen is unmounted. The actual meeting media starts after joining through LiveKit.
- **Branded connection states:** The app displays a branded loading screen while creating a meeting or establishing the LiveKit connection.

Camera and microphone access requires a supported browser and a secure context (HTTPS, or localhost during local development). Device names may only become available after the user grants browser permission.

## Meeting Capacity

Each meeting supports a maximum of **five active participants** (one host and up to four guests). The Express API enforces this limit when issuing join tokens, so a sixth participant is rejected with an HTTP `409 Conflict` response. Participants who have left the room are not counted toward the active-participant limit.

The media session is powered by LiveKit; actual concurrent usage is also subject to the limits and quotas of the configured LiveKit plan.

## Tech Stack

<div align="center">

[![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)](https://vite.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=flat&logo=socketdotio&logoColor=white)](https://socket.io/)
[![LiveKit](https://img.shields.io/badge/LiveKit-111827?style=flat)](https://livekit.io/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)](https://vercel.com/)
[![Render](https://img.shields.io/badge/Render-46E3B7?style=flat&logo=render&logoColor=black)](https://render.com/)

</div>

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React 18, Vite, React Router | Lobby, invite flow and meeting interface |
| API | Node.js, Express | Meeting creation and participant join endpoints |
| Database | MongoDB, Mongoose | Persistent meeting and chat-related data models |
| Real-time media | LiveKit Cloud, WebRTC | Audio/video rooms and participant media |
| Real-time events | Socket.IO | Application-level real-time communication |
| Frontend hosting | Vercel | Production web application |
| Backend hosting | Render | Express API service |

## Architecture

```mermaid
flowchart TD
    A[Participant A - Browser] -->|HTTPS| F[React + Vite Frontend]
    B[Participant B - Browser] -->|Invite URL| F
    F -->|REST API| E[Node.js + Express]
    E -->|Read / Write| M[(MongoDB Atlas)]
    F -->|Request access token| E
    E -->|Generate participant token| L[LiveKit Cloud]
    A <-->|WebRTC audio / video| L
    B <-->|WebRTC audio / video| L
    F <-->|Real-time events| S[Socket.IO]
    E --- S
```

### Meeting flow

1. A host enters a display name and creates a meeting.
2. The frontend requests a new room from the Express API.
3. The API creates the meeting record and returns the room details and invite URL.
4. The host shares the invite URL or room code with up to four other participants.
5. Each participant opens the link and submits a display name.
6. The backend checks the room's active participant count and rejects a new join when five participants are already active.
7. For an allowed participant, the backend issues a LiveKit connection token.
8. Participants connect to the same LiveKit room and communicate through the meeting UI.

## Getting Started

### Prerequisites

- Node.js and npm
- A MongoDB Atlas connection string (or a compatible MongoDB instance)
- A LiveKit Cloud project with a server URL, API key and API secret

### 1. Clone the repository

```bash
git clone https://github.com/aman07052005/gopratle-connect.git
cd gopratle-connect
```

### 2. Configure and run the backend

```bash
cd server
npm install
```

Create a `.env` file inside `server/`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
CLIENT_ORIGIN=http://localhost:5173
LIVEKIT_URL=your_livekit_server_url
LIVEKIT_API_KEY=your_livekit_api_key
LIVEKIT_API_SECRET=your_livekit_api_secret
```

Start the API:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 3. Configure and run the frontend

Open a second terminal:

```bash
cd client
npm install
```

Create a `.env` file inside `client/`:

```env
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
VITE_LIVEKIT_URL=your_livekit_server_url
```

Start the frontend:

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Deployment

| Component | Platform | URL |
|---|---|---|
| Frontend | Vercel | [gopratle-connect.vercel.app](https://gopratle-connect.vercel.app) |
| Backend API | Render | [gopratle-connect-api.onrender.com](https://gopratle-connect-api.onrender.com) |
| Health check | Render | [API health endpoint](https://gopratle-connect-api.onrender.com/health) |

### Production environment

Configure the frontend environment variables in Vercel:

```env
VITE_API_URL=https://gopratle-connect-api.onrender.com
VITE_SOCKET_URL=https://gopratle-connect-api.onrender.com
VITE_LIVEKIT_URL=your_livekit_server_url
```

Configure the backend environment variables in Render:

- `NODE_ENV=production`
- `MONGODB_URI`
- `CLIENT_ORIGIN=https://gopratle-connect.vercel.app`
- `LIVEKIT_URL`
- `LIVEKIT_API_KEY`
- `LIVEKIT_API_SECRET`

> **Security:** Keep API secrets in the hosting provider's environment-variable settings. Never commit `.env` files or expose LiveKit secrets in frontend code.

## Project Structure

```text
gopratle-connect/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── index.js
│   │   └── socket.js
│   ├── .env.example
│   └── package.json
├── docs/
│   └── screenshots/
│       ├── homepage.png
│       └── meeting-room.png
└── README.md
```

## Engineering Highlights

- **Separated frontend and backend:** React handles the user experience while Express exposes the application API.
- **Dedicated media infrastructure:** LiveKit handles real-time media transport rather than routing video streams through the application server.
- **Persistent data layer:** MongoDB stores application records independently of the frontend deployment.
- **Five-person room capacity:** The backend enforces a maximum of five active participants per meeting and returns a conflict response when the room is full.
- **Shareable room workflow:** Unique room identifiers make it straightforward to invite participants.\n- **Pre-join device readiness:** Participants can check camera and microphone access and select devices before connecting.\n- **Lifecycle-aware media preview:** Local preview tracks are stopped when the pre-join screen is left.
- **Independent deployments:** Frontend and backend can be built and deployed separately.

## Future Improvements

- Stronger meeting-room authorization and participant identity verification.
- LiveKit webhook-based participant lifecycle synchronization.
- More robust reconnect, network-quality and device-selection experiences.
- Automated tests for meeting creation, joining and room lifecycle.
- Meeting lifecycle cleanup and retention policies.
- Optional AI transcription and meeting summaries with explicit participant consent.

## Author

**Aman Yadav**

- GitHub: [@aman07052005](https://github.com/aman07052005)
- Project repository: [gopratle-connect](https://github.com/aman07052005/gopratle-connect)
- Live application: [GoPratle Connect](https://gopratle-connect.vercel.app)

---

<div align="center">

**If you find this project interesting, consider giving the repository a star.**

Built with care to make real-time conversations simpler.

</div>
