import { useEffect, useState } from 'react';

interface DemoTrack {
  title: string;
  artist: string;
  durationSec: number;
  swatch: string;
  accent: string;
}

const DEMO_TRACKS: DemoTrack[] = [
  {
    title: 'Sample Track 01',
    artist: 'Demo Preview · ESP32 TFT',
    durationSec: 185,
    swatch: '#d4a154',
    accent: '#2b2622',
  },
  {
    title: 'Midnight Circuit',
    artist: 'Simulated Metadata',
    durationSec: 214,
    swatch: '#8c6528',
    accent: '#141312',
  },
  {
    title: 'SPI Clock Loop',
    artist: 'Keychain Display Test',
    durationSec: 162,
    swatch: '#e5b972',
    accent: '#3b332c',
  },
];

function formatTime(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function Esp32DemoWidget() {
  const [powered, setPowered] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [trackIdx, setTrackIdx] = useState(0);
  const [elapsed, setElapsed] = useState(42);
  const [txPulse, setTxPulse] = useState(false);

  const track = DEMO_TRACKS[trackIdx];

  useEffect(() => {
    if (!powered || !playing) return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= track.durationSec) {
          setTrackIdx((i) => (i + 1) % DEMO_TRACKS.length);
          setTxPulse(true);
          window.setTimeout(() => setTxPulse(false), 450);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [powered, playing, track.durationSec]);

  const triggerTx = () => {
    setTxPulse(true);
    window.setTimeout(() => setTxPulse(false), 420);
  };

  const changeTrack = (dir: -1 | 1) => {
    if (!powered) return;
    setTrackIdx((i) => (i + dir + DEMO_TRACKS.length) % DEMO_TRACKS.length);
    setElapsed(0);
    triggerTx();
  };

  const progressPct = Math.min(100, (elapsed / track.durationSec) * 100);

  return (
    <div className="esp-sim" aria-label="Interactive ESP32 Keychain TFT Simulator">
      <div className="esp-sim-top">
        <span className="esp-sim-title">
          <span className={`esp-led${powered ? ' is-on' : ''}${txPulse ? ' is-tx' : ''}`} />
          ESP32 TFT Simulator
        </span>
        <button
          type="button"
          className={`esp-power-btn${powered ? ' is-on' : ''}`}
          onClick={() => {
            setPowered((p) => !p);
            triggerTx();
          }}
        >
          {powered ? 'Power: ON' : 'Power: OFF'}
        </button>
      </div>

      <div className={`esp-tft${powered ? '' : ' is-off'}`}>
        {powered ? (
          <>
            <div className="esp-tft-status">
              <span>{txPulse ? 'SPI: SYNC' : playing ? 'SPI: LIVE' : 'SPI: IDLE'}</span>
              <span>
                {trackIdx + 1}/{DEMO_TRACKS.length}
              </span>
            </div>

            <div className="esp-tft-body">
              <div
                className="esp-album-art"
                style={{
                  background: `linear-gradient(135deg, ${track.swatch} 0%, ${track.swatch} 62%, ${track.accent} 62%, ${track.accent} 100%)`,
                }}
                aria-hidden="true"
              >
                <span className={`esp-eq${playing ? ' is-playing' : ''}`}>
                  <i />
                  <i />
                  <i />
                </span>
              </div>

              <div className="esp-track-info">
                <div className="esp-track-title">{track.title}</div>
                <div className="esp-track-artist">{track.artist}</div>
              </div>
            </div>

            <div className="esp-progress-wrap">
              <input
                type="range"
                min={0}
                max={track.durationSec}
                value={elapsed}
                aria-label="Simulated playback position"
                className="esp-scrubber"
                onChange={(e) => {
                  setElapsed(Number(e.target.value));
                  triggerTx();
                }}
              />
              <div className="esp-time-row tabular">
                <span>{formatTime(elapsed)}</span>
                <span className="esp-bar-visual">
                  <span style={{ width: `${progressPct}%` }} />
                </span>
                <span>{formatTime(track.durationSec)}</span>
              </div>
            </div>

            <div className="esp-controls">
              <button type="button" className="esp-hw-btn" onClick={() => changeTrack(-1)} aria-label="Previous demo track">
                ‹‹ Prev
              </button>
              <button
                type="button"
                className="esp-hw-btn is-primary"
                onClick={() => {
                  setPlaying((p) => !p);
                  triggerTx();
                }}
              >
                {playing ? 'Pause' : 'Play'}
              </button>
              <button type="button" className="esp-hw-btn" onClick={() => changeTrack(1)} aria-label="Next demo track">
                Next ››
              </button>
            </div>
          </>
        ) : (
          <div className="esp-waiting">
            <span>Display asleep</span>
            <small>Press Power to initialize TFT</small>
          </div>
        )}
      </div>

      <p className="esp-sim-note">Interactive demo · sample text only</p>
    </div>
  );
}
