import { useState } from 'react';
import { Link, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { LiveKitRoom, VideoConference } from '@livekit/components-react';
import '@livekit/components-styles';

const API = import.meta.env.VITE_API_URL;

function Home() {
  const [name, setName] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function createMeeting(event) {
    event.preventDefault();
    setBusy(true); setError('');
    try {
      const { data } = await axios.post(`${API}/api/meetings`, { displayName: name });
      navigate(`/room/${data.roomName}`, { state: { displayName: name } });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create a meeting. Please try again.');
    } finally { setBusy(false); }
  }

  function joinMeeting(event) {
    event.preventDefault();
    if (!roomCode.trim()) return setError('Enter a meeting code or room name.');
    navigate(`/room/${roomCode.trim()}`, { state: { displayName: name } });
  }

  return <main className="shell">
    <nav className="nav"><Link to="/" className="brand">GoPratle<span>Connect</span></Link><span className="nav-note">Simple. Private. Connected.</span></nav>
    <section className="hero">
      <div className="eyebrow">ONE-TO-ONE VIDEO MEETINGS</div>
      <h1>Make every<br/><span>conversation</span> count.</h1>
      <p className="sub">Start a secure video conversation in seconds. No complicated setup, just share a link and connect.</p>
      <form className="panel" onSubmit={createMeeting}>
        <label htmlFor="displayName">Your display name</label>
        <input id="displayName" value={name} onChange={e => setName(e.target.value)} maxLength={80} required placeholder="Enter your name"/>
        <button disabled={busy || !name.trim()}>{busy ? 'Creating…' : 'Create a meeting'} <span>→</span></button>
        <div className="or"><span/>or join an existing meeting<span/></div>
        <div className="join-row"><input value={roomCode} onChange={e => setRoomCode(e.target.value)} placeholder="Paste meeting code" aria-label="Meeting code"/><button type="button" className="secondary" onClick={joinMeeting} disabled={!name.trim() || !roomCode.trim()}>Join</button></div>
        {error && <p className="error">{error}</p>}
      </form>
    </section>
    <footer>Built for clear, reliable conversations.</footer>
  </main>;
}

function Room() {
  const { roomName } = useParams();
  const [displayName, setDisplayName] = useState('');
  const [connection, setConnection] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function join(event) {
    event.preventDefault(); setBusy(true); setError('');
    try {
      const { data } = await axios.post(`${API}/api/meetings/${roomName}/join`, { displayName });
      setConnection(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to join this meeting.');
    } finally { setBusy(false); }
  }

  if (!connection) return <main className="shell centered">
    <Link to="/" className="brand">GoPratle<span>Connect</span></Link>
    <form className="panel join-panel" onSubmit={join}>
      <div className="eyebrow">YOU'RE INVITED</div><h2>Join meeting</h2>
      <p className="sub small">Room: <strong>{roomName}</strong></p>
      <label htmlFor="joinName">Your display name</label>
      <input id="joinName" value={displayName} onChange={e => setDisplayName(e.target.value)} required maxLength={80} placeholder="Enter your name"/>
      <button disabled={busy || !displayName.trim()}>{busy ? 'Joining…' : 'Continue to call →'}</button>
      {error && <p className="error">{error}</p>}
    </form>
  </main>;

  return <div className="call-shell">
    <header className="call-header"><Link to="/" className="brand">GoPratle<span>Connect</span></Link><span className="room-label">Room · {roomName}</span></header>
    <LiveKitRoom
      token={connection.token}
      serverUrl={connection.livekitUrl}
      connect={true}
      video={true}
      audio={true}
      onDisconnected={() => setConnection(null)}
      data-lk-theme="default"
      style={{ height: 'calc(100vh - 70px)' }}
    >
      <VideoConference />
    </LiveKitRoom>
  </div>;
}

export default function App() {
  return <Routes><Route path="/" element={<Home/>}/><Route path="/room/:roomName" element={<Room/>}/></Routes>;
}
