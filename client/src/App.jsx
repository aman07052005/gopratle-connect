import { useEffect, useState } from 'react';
import { Link, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { LiveKitRoom, VideoConference } from '@livekit/components-react';
import '@livekit/components-styles';

const API = import.meta.env.VITE_API_URL;

function Brand() {
  return <Link to="/" className="brand"><span className="brand-mark">G</span><span>GoPratle<span className="brand-accent">Connect</span></span></Link>;
}

function Home() {
  const [name, setName] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function createMeeting(event) {
    event.preventDefault(); setBusy(true); setError('');
    try {
      const { data } = await axios.post(`${API}/api/meetings`, { displayName: name.trim() });
      navigate(`/room/${data.roomName}`, { state: { displayName: name.trim() } });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create a meeting. Please try again.');
    } finally { setBusy(false); }
  }

  function joinMeeting(event) {
    event.preventDefault();
    const code = roomCode.trim().replace(/^https?:\/\/[^/]+\/room\//, '').replace(/^\/?room\//, '').replace(/\/$/, '');
    if (!code) return setError('Paste a meeting link or enter a room code.');
    navigate(`/room/${encodeURIComponent(code)}`, { state: { displayName: name.trim() } });
  }

  return <main className="home-shell">
<<<<<<< Updated upstream
    <header className="topbar"><Brand /><div className="topbar-note"><i /> Simple. Private. Connected.</div></header>
    <section className="hero-grid">
      <div className="hero-copy">
        <div className="eyebrow"><span /> ONE-TO-ONE VIDEO MEETINGS</div>
        <h1>Good conversations<br />start with <em>one click.</em></h1>
        <p className="hero-description">Bring people closer, wherever they are. Start a face-to-face conversation in seconds with a simple meeting link.</p>
        <div className="hero-points"><span>✓ Crystal-clear video</span><span>✓ Instant meeting rooms</span><span>✓ Easy link sharing</span></div>
        <div className="visual-card"><div className="visual-kicker"><b /> LIVE PREVIEW <span>•••</span></div><div className="visual-avatar">G</div><div className="visual-caption"><strong>Your next conversation</strong><small>Just a click away</small></div><div className="visual-bars">{Array.from({length:15},(_,i)=><i key={i}/>)}</div><div className="visual-chip">✦ Made for meaningful moments</div></div>
=======
    <header className="topbar"><Brand /><div className="topbar-right"><span className="online-dot" /> Simple. Private. Connected.</div></header>
    <section className="hero-grid">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line" /> ONE-TO-ONE VIDEO MEETINGS</div>
        <h1>Good conversations<br />start with <span>one click.</span></h1>
        <p className="hero-description">Bring people closer, wherever they are. Start a face-to-face conversation in seconds with a simple meeting link.</p>
        <div className="hero-points"><span><i>✓</i> Crystal-clear video</span><span><i>✓</i> Instant meeting rooms</span><span><i>✓</i> Easy link sharing</span></div>
        <div className="hero-visual"><div className="visual-glow" /><div className="visual-card">
          <div className="visual-top"><span className="visual-live"><b /> LIVE PREVIEW</span><span>•••</span></div>
          <div className="visual-avatar">G</div><div className="visual-caption"><strong>Your next conversation</strong><span>Just a click away</span></div>
          <div className="visual-wave">{Array.from({length:15},(_,i)=><i key={i}/>)}</div>
        </div><div className="floating-chip"><span>✦</span> Made for meaningful moments</div></div>
>>>>>>> Stashed changes
      </div>
      <div className="action-column">
        <form className="action-card create-card" onSubmit={createMeeting}>
          <div className="card-icon">↗</div><div className="card-kicker">START SOMETHING NEW</div><h2>Create a meeting</h2>
          <p>Set up a private room and invite someone to join you.</p>
          <label htmlFor="displayName">Your name</label>
          <input id="displayName" value={name} onChange={e=>setName(e.target.value)} maxLength={80} required placeholder="How should people call you?" />
<<<<<<< Updated upstream
          <button className="primary-button" disabled={busy || !name.trim()}>{busy ? 'Creating room…' : <>Create meeting <span>↗</span></>}</button>
=======
          <button className="primary-button" disabled={busy || !name.trim()}>{busy ? <><span className="button-spinner"/> Creating room…</> : <>Create meeting <span>↗</span></>}</button>
>>>>>>> Stashed changes
        </form>
        <form className="action-card join-card" onSubmit={joinMeeting}>
          <div className="join-heading"><div className="card-icon muted-icon">⌁</div><div><div className="card-kicker">GOT AN INVITATION?</div><h2>Join a meeting</h2></div></div>
          <p>Paste the invite link or enter the room code.</p>
          <label htmlFor="roomCode">Meeting link or code</label>
<<<<<<< Updated upstream
          <div className="join-row"><input id="roomCode" value={roomCode} onChange={e=>setRoomCode(e.target.value)} placeholder="Paste link or room code" /><button className="join-button" type="submit" disabled={!name.trim() || !roomCode.trim()}>Join →</button></div>
          <small className="name-hint">Joining as <strong>{name.trim() || 'your display name'}</strong></small>
=======
          <div className="join-input-row"><input id="roomCode" value={roomCode} onChange={e=>setRoomCode(e.target.value)} placeholder="Paste link or room code" /><button className="join-button" type="submit" disabled={!name.trim() || !roomCode.trim()}>Join <span>→</span></button></div>
          <div className="name-hint">Joining as <strong>{name.trim() || 'your display name'}</strong></div>
>>>>>>> Stashed changes
        </form>
        {error && <div className="error-toast" role="alert">{error}</div>}
      </div>
    </section>
<<<<<<< Updated upstream
    <section className="feature-strip"><div><b>◉</b><span><strong>Face-to-face, instantly</strong><small>No complicated setup</small></span></div><div><b>⌁</b><span><strong>Share with one link</strong><small>Invite anyone, anywhere</small></span></div><div><b>✧</b><span><strong>Stay in the moment</strong><small>Simple tools that just work</small></span></div></section>
=======
    <section className="feature-strip">
      <div><span className="feature-icon">◉</span><div><strong>Face-to-face, instantly</strong><small>No complicated setup</small></div></div>
      <div><span className="feature-icon">⌁</span><div><strong>Share with one link</strong><small>Invite anyone, anywhere</small></div></div>
      <div><span className="feature-icon">✧</span><div><strong>Stay in the moment</strong><small>Simple tools that just work</small></div></div>
    </section>
>>>>>>> Stashed changes
    <footer className="home-footer"><Brand /><span>Built for clear, reliable conversations.</span><span>© {new Date().getFullYear()} GoPratle Connect</span></footer>
  </main>;
}

function Room() {
  const { roomName } = useParams();
  const [displayName, setDisplayName] = useState('');
  const [connection, setConnection] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!connection) return;
<<<<<<< Updated upstream
    const id = window.setInterval(() => setElapsed(v=>v+1), 1000);
    return () => window.clearInterval(id);
  }, [connection]);

  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(() => setNotice(''), 2300);
    return () => window.clearTimeout(id);
  }, [notice]);
=======
    const timer = window.setInterval(() => setElapsed(v=>v+1),1000);
    return () => window.clearInterval(timer);
  },[connection]);
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(()=>setNotice(''),2400);
    return () => window.clearTimeout(timer);
  },[notice]);
>>>>>>> Stashed changes

  async function join(event) {
    event.preventDefault(); setBusy(true); setError('');
    try {
      const { data } = await axios.post(`${API}/api/meetings/${roomName}/join`, { displayName: displayName.trim() });
      setConnection(data); setElapsed(0);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to join this meeting. Check the invite link and try again.');
    } finally { setBusy(false); }
  }

  async function copyInvite() {
    try { await navigator.clipboard.writeText(window.location.href); setNotice('Meeting link copied to clipboard'); }
    catch { setNotice('Copy was blocked. Copy the URL from your address bar.'); }
  }

<<<<<<< Updated upstream
  const duration = `${String(Math.floor(elapsed/60)).padStart(2,'0')}:${String(elapsed%60).padStart(2,'0')}`;

  if (!connection) return <main className="invite-shell">
    <header className="invite-topbar"><Brand /><span className="secure-label"><i /> PRIVATE ROOM</span></header>
    <section className="invite-layout">
      <div className="invite-copy"><div className="eyebrow"><span /> YOU'VE BEEN INVITED</div><h1>You're one step<br />away from <em>connecting.</em></h1><p>Enter your name and step into the conversation. Your meeting is ready when you are.</p><div className="room-detail"><b>⌘</b><span><small>MEETING ROOM</small><strong>{roomName}</strong></span><i>● READY</i></div></div>
      <form className="invite-card" onSubmit={join}><div className="card-icon">↗</div><div className="card-kicker">WELCOME IN</div><h2>Join the conversation</h2><p>How would you like to appear to others?</p><label htmlFor="joinName">Your display name</label><input id="joinName" value={displayName} onChange={e=>setDisplayName(e.target.value)} required maxLength={80} placeholder="Enter your name" /><button className="primary-button" disabled={busy || !displayName.trim()}>{busy ? 'Joining room…' : <>Join meeting <span>→</span></>}</button>{error && <p className="error-message" role="alert">{error}</p>}<small className="privacy-note">♢ Your browser may ask for camera and microphone access.</small></form>
    </section>
    <footer className="invite-footer">GoPratle Connect · Simple. Private. Connected.</footer>
  </main>;

  return <div className="call-shell">
    <header className="call-topbar"><Brand /><div className="call-room"><i /> IN A MEETING <span>/</span> {roomName}</div><div className="call-actions"><span className="call-duration">{duration}</span><button onClick={copyInvite} className="copy-invite">↗ Copy invite</button></div></header>
    <div className="conference-wrap"><LiveKitRoom token={connection.token} serverUrl={connection.livekitUrl} connect={true} video={true} audio={true} onDisconnected={()=>setConnection(null)} data-lk-theme="default" style={{height:'100%',width:'100%'}}><VideoConference /></LiveKitRoom></div>
    {notice && <div className="toast-message" role="status"><b>✓</b>{notice}</div>}
=======
  const time = `${String(Math.floor(elapsed/60)).padStart(2,'0')}:${String(elapsed%60).padStart(2,'0')}`;

  if (!connection) return <main className="invite-shell">
    <div className="invite-orb orb-one"/><div className="invite-orb orb-two"/>
    <header className="invite-topbar"><Brand/><span className="secure-label"><span/> PRIVATE ROOM</span></header>
    <section className="invite-layout">
      <div className="invite-copy"><div className="eyebrow"><span className="eyebrow-line"/> YOU'VE BEEN INVITED</div>
        <h1>You're one step<br/>away from <span>connecting.</span></h1>
        <p>Enter your name and step into the conversation. Your meeting is ready when you are.</p>
        <div className="invite-room"><span className="room-symbol">⌘</span><div><small>MEETING ROOM</small><strong>{roomName}</strong></div><span className="room-status"><i/> READY</span></div>
      </div>
      <form className="invite-card" onSubmit={join}>
        <div className="invite-card-icon">↗</div><div className="card-kicker">WELCOME IN</div><h2>Join the conversation</h2>
        <p>How would you like to appear to others?</p>
        <label htmlFor="joinName">Your display name</label>
        <input id="joinName" value={displayName} onChange={e=>setDisplayName(e.target.value)} required maxLength={80} placeholder="Enter your name" autoComplete="name"/>
        <button className="primary-button" disabled={busy || !displayName.trim()}>{busy ? <><span className="button-spinner"/> Joining room…</> : <>Join meeting <span>→</span></>}</button>
        {error && <p className="error-message" role="alert">{error}</p>}
        <div className="privacy-note"><span>♢</span> Your browser may ask for camera and microphone access.</div>
      </form>
    </section>
    <footer className="invite-footer">GoPratle Connect <span>·</span> Simple. Private. Connected.</footer>
  </main>;

  return <div className="call-shell call-shell-upgraded">
    <header className="call-topbar call-topbar-upgraded">
      <div className="call-brand-group"><Brand/><span className="call-secure-tag"><i/> PRIVATE CALL</span></div>
      <div className="call-topbar-center"><span className="call-live-dot"/> LIVE NOW <span className="topbar-divider">/</span><span className="call-room-name">{roomName}</span></div>
      <div className="call-topbar-actions"><div className="duration-wrap"><span className="duration-label">CALL TIME</span><span className="call-duration">{time}</span></div><button className="copy-link-button" onClick={copyInvite}><span>↗</span> Copy invite</button></div>
    </header>
    <div className="call-context-bar"><div><strong>You're connected</strong><span>Your video meeting is live. Share the invite link to bring someone in.</span></div><span className="call-room-chip">ROOM&nbsp; {roomName}</span></div>
    <div className="conference-wrap conference-wrap-upgraded">
      <LiveKitRoom token={connection.token} serverUrl={connection.livekitUrl} connect={true} video={true} audio={true}
        onDisconnected={()=>setConnection(null)} data-lk-theme="default" style={{height:'100%',width:'100%'}}>
        <VideoConference />
      </LiveKitRoom>
    </div>
    <footer className="call-footer"><span><i/> End-to-end media transport powered by LiveKit</span><span>GoPratle Connect <b>·</b> Stay connected</span></footer>
    {notice && <div className="toast-message" role="status"><span>✓</span>{notice}</div>}
>>>>>>> Stashed changes
  </div>;
}

export default function App() {
  return <Routes><Route path="/" element={<Home/>}/><Route path="/room/:roomName" element={<Room/>}/></Routes>;
}