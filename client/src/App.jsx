import { useEffect, useRef, useState } from 'react';
import { Link, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { LiveKitRoom, VideoConference } from '@livekit/components-react';
import '@livekit/components-styles';

const API = import.meta.env.VITE_API_URL;

function Brand() {
  return <Link to="/" className="brand" aria-label="GoPratle Connect home"><img className="brand-logo" src="/brand-icon.svg" alt="" /><span>GoPratle<span className="brand-accent">Connect</span></span></Link>;
}

function LoadingScreen({ title = 'Getting your meeting ready', detail = 'Preparing a secure space for your conversation.' }) {
  return <div className="brand-loading" role="status" aria-live="polite">
    <div className="loading-glow" />
    <img src="/brand-icon.svg" alt="" className="loading-logo" />
    <div className="loading-spinner" />
    <h2>{title}</h2><p>{detail}</p>
    <span className="loading-footnote">GO PRATLE CONNECT <i /> MADE FOR MEANINGFUL MOMENTS</span>
  </div>;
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
    <header className="topbar"><Brand /><div className="topbar-right"><span className="online-dot" /> Simple. Private. Connected.</div></header>
    <section className="hero-grid">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line" /> GROUP VIDEO MEETINGS</div>
        <h1>Good conversations<br />start with <span>one click.</span></h1>
        <p className="hero-description">Bring people closer, wherever they are. Start a face-to-face conversation with up to five people in seconds using one simple meeting link.</p>
        <div className="hero-points"><span><i>✓</i> Crystal-clear video</span><span><i>✓</i> Instant meeting rooms</span><span><i>✓</i> Easy link sharing</span></div>
        <div className="hero-visual"><div className="visual-glow" /><div className="visual-card">
          <div className="visual-top"><span className="visual-live"><b /> LIVE PREVIEW</span><span>•••</span></div>
          <div className="visual-avatar">G</div><div className="visual-caption"><strong>Your next conversation</strong><span>Just a click away</span></div>
          <div className="visual-wave">{Array.from({length:15},(_,i)=><i key={i}/>)}</div>
        </div><div className="floating-chip"><span>★</span> Made for meaningful moments</div></div>
      </div>
      <div className="action-column">
        <form className="action-card create-card" onSubmit={createMeeting}>
          <div className="card-icon">+</div><div className="card-kicker">START SOMETHING NEW</div><h2>Create a meeting</h2>
          <p>Set up a private room and invite up to four other people.</p>
          <label htmlFor="displayName">Your name</label>
          <input id="displayName" value={name} onChange={e=>setName(e.target.value)} maxLength={80} required placeholder="How should people call you?" />
          <button className="primary-button" disabled={busy || !name.trim()}>{busy ? <><span className="button-spinner"/> Creating room...</> : <>Create meeting <span>+</span></>}</button>
        </form>
        <form className="action-card join-card" onSubmit={joinMeeting}>
          <div className="join-heading"><div className="card-icon muted-icon">↗</div><div><div className="card-kicker">GOT AN INVITATION?</div><h2>Join a meeting</h2></div></div>
          <p>Paste the invite link or enter the room code.</p>
          <label htmlFor="roomCode">Meeting link or code</label>
          <div className="join-input-row"><input id="roomCode" value={roomCode} onChange={e=>setRoomCode(e.target.value)} placeholder="Paste link or room code" /><button className="join-button" type="submit" disabled={!name.trim() || !roomCode.trim()}>Join <span>→</span></button></div>
          <div className="name-hint">Joining as <strong>{name.trim() || 'your display name'}</strong></div>
        </form>
        {error && <div className="error-toast" role="alert">{error}</div>}
      </div>
    </section>
    <section className="feature-strip">
      <div><span className="feature-icon">●</span><div><strong>Face-to-face, instantly</strong><small>No complicated setup</small></div></div>
      <div><span className="feature-icon">↗</span><div><strong>Share with one link</strong><small>Invite anyone, anywhere</small></div></div>
      <div><span className="feature-icon">★</span><div><strong>Stay in the moment</strong><small>Simple tools that just work</small></div></div>
    </section>
    <footer className="home-footer"><Brand /><span>Built for clear, reliable conversations.</span><span>© {new Date().getFullYear()} GoPratle Connect</span></footer>
    {busy && <LoadingScreen title="Creating your meeting" detail="Setting up your private room. This usually takes just a moment."/>}
  </main>;
}

function DevicePreflight({ cameraId, setCameraId, microphoneId, setMicrophoneId, cameraEnabled, setCameraEnabled, microphoneEnabled, setMicrophoneEnabled }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [cameras, setCameras] = useState([]);
  const [microphones, setMicrophones] = useState([]);
  const [previewError, setPreviewError] = useState('');
  const [loading, setLoading] = useState(false);

  function stopStream() {
    streamRef.current?.getTracks().forEach(track => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  }

  async function startPreview(next = {}) {
    const useCamera = next.cameraEnabled ?? cameraEnabled;
    const useMic = next.microphoneEnabled ?? microphoneEnabled;
    const nextCamera = next.cameraId ?? cameraId;
    const nextMic = next.microphoneId ?? microphoneId;
    if (!useCamera && !useMic) {
      stopStream(); setStarted(true); setPreviewError('Turn on your camera or microphone to preview your devices.'); return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setPreviewError('Camera and microphone access requires HTTPS and a supported browser.'); return;
    }
    setLoading(true); setPreviewError('');
    try {
      stopStream();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: useCamera ? (nextCamera ? { deviceId: { exact: nextCamera } } : true) : false,
        audio: useMic ? (nextMic ? { deviceId: { exact: nextMic } } : true) : false
      });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setStarted(true);
      const devices = await navigator.mediaDevices.enumerateDevices();
      setCameras(devices.filter(device => device.kind === 'videoinput'));
      setMicrophones(devices.filter(device => device.kind === 'audioinput'));
      const activeCamera = stream.getVideoTracks()[0]?.getSettings().deviceId;
      const activeMic = stream.getAudioTracks()[0]?.getSettings().deviceId;
      if (activeCamera && !nextCamera) setCameraId(activeCamera);
      if (activeMic && !nextMic) setMicrophoneId(activeMic);
    } catch (err) {
      setPreviewError(err.name === 'NotAllowedError'
        ? 'Camera or microphone permission was blocked. Allow access in your browser settings and try again.'
        : err.name === 'NotFoundError'
          ? 'No matching camera or microphone was found. Choose another device.'
          : 'Could not start your device preview. Check that your devices are available.');
    } finally { setLoading(false); }
  }

  useEffect(() => () => {
    streamRef.current?.getTracks().forEach(track => track.stop());
  }, []);

  async function chooseCamera(value) {
    setCameraId(value);
    if (started) await startPreview({ cameraId: value });
  }
  async function chooseMicrophone(value) {
    setMicrophoneId(value);
    if (started) await startPreview({ microphoneId: value });
  }
  async function toggleCamera() {
    const next = !cameraEnabled; setCameraEnabled(next);
    if (started) await startPreview({ cameraEnabled: next });
  }
  async function toggleMicrophone() {
    const next = !microphoneEnabled; setMicrophoneEnabled(next);
    if (started) await startPreview({ microphoneEnabled: next });
  }

  return <section className="preflight-card">
    <div className="preflight-heading"><div><div className="card-kicker">BEFORE YOU JOIN</div><h3>Check your setup</h3><p>Make sure you look and sound the way you want.</p></div><span className="preflight-private"><i/> PRIVATE PREVIEW</span></div>
    <div className="preflight-preview">
      <video ref={videoRef} autoPlay muted playsInline className={cameraEnabled && started ? 'preview-video is-visible' : 'preview-video'} />
      {(!cameraEnabled || !started) && <div className="preview-placeholder"><img src="/brand-icon.svg" alt=""/><span>{cameraEnabled ? 'Your camera preview will appear here' : 'Camera is turned off'}</span></div>}
      <span className="preview-self-label">YOU · PREVIEW</span>
      {started && <span className="preview-live-indicator"><i/> LOCAL PREVIEW</span>}
    </div>
    <div className="preflight-device-grid">
      <div className="device-field"><label htmlFor="cameraSelect">Camera</label><select id="cameraSelect" value={cameraId} onChange={e=>chooseCamera(e.target.value)} disabled={!cameras.length}><option value="">Default camera</option>{cameras.map((device,index)=><option key={device.deviceId || index} value={device.deviceId}>{device.label || `Camera ${index+1}`}</option>)}</select></div>
      <div className="device-field"><label htmlFor="microphoneSelect">Microphone</label><select id="microphoneSelect" value={microphoneId} onChange={e=>chooseMicrophone(e.target.value)} disabled={!microphones.length}><option value="">Default microphone</option>{microphones.map((device,index)=><option key={device.deviceId || index} value={device.deviceId}>{device.label || `Microphone ${index+1}`}</option>)}</select></div>
    </div>
    <div className="preflight-actions">
      <button type="button" className={cameraEnabled ? 'device-toggle active' : 'device-toggle'} onClick={toggleCamera}><span>{cameraEnabled ? '▣' : '▢'}</span> Camera {cameraEnabled ? 'on' : 'off'}</button>
      <button type="button" className={microphoneEnabled ? 'device-toggle active' : 'device-toggle'} onClick={toggleMicrophone}><span>{microphoneEnabled ? '♫' : '♪'}</span> Mic {microphoneEnabled ? 'on' : 'off'}</button>
      <button type="button" className="preview-start-button" onClick={()=>startPreview()} disabled={loading}>{loading ? <><span className="button-spinner"/> Starting preview</> : started ? 'Refresh preview' : 'Enable camera & mic'}</button>
    </div>
    {previewError && <p className="preflight-error" role="alert">{previewError}</p>}
    <p className="preflight-note">Your preview is private. You won't be visible to other participants until you join the meeting.</p>
  </section>;
}

function Room() {
  const { roomName } = useParams();
  const location = useLocation();
  const [displayName, setDisplayName] = useState(location.state?.displayName || '');
  const [connection, setConnection] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [elapsed, setElapsed] = useState(0);
  const [cameraId, setCameraId] = useState('');
  const [microphoneId, setMicrophoneId] = useState('');
  const [cameraEnabled, setCameraEnabled] = useState(true);
  const [microphoneEnabled, setMicrophoneEnabled] = useState(true);
  const [liveKitConnected, setLiveKitConnected] = useState(false);

  useEffect(() => {
    if (!connection || !liveKitConnected) return;
    const timer = window.setInterval(() => setElapsed(v=>v+1),1000);
    return () => window.clearInterval(timer);
  },[connection,liveKitConnected]);
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(()=>setNotice(''),2400);
    return () => window.clearTimeout(timer);
  },[notice]);

  async function join(event) {
    event.preventDefault(); setBusy(true); setError('');
    try {
      const { data } = await axios.post(`${API}/api/meetings/${roomName}/join`, { displayName: displayName.trim() });
      setConnection(data); setElapsed(0); setLiveKitConnected(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to join this meeting. Check the invite link and try again.');
    } finally { setBusy(false); }
  }

  async function copyInvite() {
    try { await navigator.clipboard.writeText(window.location.href); setNotice('Meeting link copied to clipboard'); }
    catch { setNotice('Copy was blocked. Copy the URL from your address bar.'); }
  }

  const time = `${String(Math.floor(elapsed/60)).padStart(2,'0')}:${String(elapsed%60).padStart(2,'0')}`;

  if (!connection) return <main className="invite-shell">
    <div className="invite-orb orb-one"/><div className="invite-orb orb-two"/>
    <header className="invite-topbar"><Brand/><span className="secure-label"><span/> PRIVATE ROOM</span></header>
    <section className="invite-layout invite-layout-preflight">
      <div className="invite-copy"><div className="eyebrow"><span className="eyebrow-line"/> YOU'VE BEEN INVITED</div>
        <h1>You're one step<br/>away from <span>connecting.</span></h1>
        <p>Choose your camera and microphone, check your preview, and join when you're ready.</p>
        <div className="invite-room"><span className="room-symbol">◉</span><div><small>MEETING ROOM</small><strong>{roomName}</strong></div><span className="room-status"><i/> READY</span></div>
        <div className="invite-capacity-note"><span>✦</span> Up to five people can meet in this room.</div>
      </div>
      <div className="preflight-column">
        <form className="invite-card invite-identity-card" onSubmit={join}>
          <div className="invite-card-icon">+</div><div className="card-kicker">WELCOME IN</div><h2>Join the conversation</h2>
          <label htmlFor="joinName">Your display name</label>
          <input id="joinName" value={displayName} onChange={e=>setDisplayName(e.target.value)} required maxLength={80} placeholder="Enter your name" autoComplete="name"/>
          <button className="primary-button" disabled={busy || !displayName.trim()}>{busy ? <><span className="button-spinner"/> Joining room...</> : <>Join meeting <span>→</span></>}</button>
          {error && <p className="error-message" role="alert">{error}</p>}
        </form>
        <DevicePreflight cameraId={cameraId} setCameraId={setCameraId} microphoneId={microphoneId} setMicrophoneId={setMicrophoneId} cameraEnabled={cameraEnabled} setCameraEnabled={setCameraEnabled} microphoneEnabled={microphoneEnabled} setMicrophoneEnabled={setMicrophoneEnabled}/>
      </div>
    </section>
    <footer className="invite-footer">GoPratle Connect <span>·</span> Simple. Private. Connected.</footer>
    {busy && <LoadingScreen title="Creating your place in the room" detail="Checking the invitation and preparing your connection."/>}
  </main>;

  return <div className="call-shell call-shell-upgraded">
    <header className="call-topbar call-topbar-upgraded">
      <div className="call-brand-group"><Brand/><span className="call-secure-tag"><i/> PRIVATE CALL</span></div>
      <div className="call-topbar-center"><span className="call-live-dot"/> LIVE NOW <span className="topbar-divider">/</span><span className="call-room-name">{roomName}</span></div>
      <div className="call-topbar-actions"><div className="duration-wrap"><span className="duration-label">CALL TIME</span><span className="call-duration">{time}</span></div><button className="copy-link-button" onClick={copyInvite}><span>+</span> Copy invite</button></div>
    </header>
    <div className="call-context-bar"><div><strong>You're connected</strong><span>Your video meeting is live. Share the invite link to bring someone in.</span></div><span className="call-room-chip">ROOM&nbsp; {roomName}</span></div>
    <div className="conference-wrap conference-wrap-upgraded">
      <LiveKitRoom token={connection.token} serverUrl={connection.livekitUrl} connect={true}
        video={cameraEnabled ? (cameraId ? { deviceId: cameraId } : true) : false}
        audio={microphoneEnabled ? (microphoneId ? { deviceId: microphoneId } : true) : false}
        onConnected={()=>setLiveKitConnected(true)}
        onDisconnected={()=>{setLiveKitConnected(false);setConnection(null);}}
        data-lk-theme="default" style={{height:'100%',width:'100%'}}>
        <VideoConference/>
      </LiveKitRoom>
    </div>
    <footer className="call-footer"><span><i/> End-to-end media transport powered by LiveKit</span><span>GoPratle Connect <b>·</b> Stay connected</span></footer>
    {notice && <div className="toast-message" role="status"><span>✓</span>{notice}</div>}
    {!liveKitConnected && <LoadingScreen title="Connecting your meeting" detail="Setting up your camera, microphone and secure LiveKit connection."/>}
  </div>;
}

export default function App() {
  return <Routes><Route path="/" element={<Home/>}/><Route path="/room/:roomName" element={<Room/>}/></Routes>;
}
