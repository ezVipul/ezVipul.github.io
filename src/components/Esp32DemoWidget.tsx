import { useEffect, useRef, useState } from 'react';
import { BansuriSynth } from '../utils/bansuriSynth';

interface DemoTrack {
  title: string;
  artist: string;
  raagLabel: string;
  durationSec: number;
  swatch: string;
  accent: string;
}

const DEMO_TRACKS: DemoTrack[] = [
  {
    title: 'Vrindavan Bansuri',
    artist: 'Krishna Flute · Raag Bhupali',
    raagLabel: 'Raag Bhupali',
    durationSec: 185,
    swatch: '#d4a154',
    accent: '#2b2622',
  },
  {
    title: 'Yamuna Night Flute',
    artist: 'Slow Alap · Raag Yaman',
    raagLabel: 'Raag Yaman',
    durationSec: 214,
    swatch: '#8c6528',
    accent: '#141312',
  },
  {
    title: 'Dawn Flute Loop',
    artist: 'Morning Breeze · Bansuri',
    raagLabel: 'Morning Flute',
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
  const [soundOn, setSoundOn] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const [elapsed, setElapsed] = useState(42);
  const [txPulse, setTxPulse] = useState(false);

  const synthRef = useRef<BansuriSynth | null>(null);
  const track = DEMO_TRACKS[trackIdx];

  // Clean up audio when switching back to Portrait or unmounting
  useEffect(() => {
    return () => {
      synthRef.current?.destroy();
      synthRef.current = null;
    };
  }, []);

  // Keep synthesized bansuri audio synced to simulator power/play/sound state
  useEffect(() => {
    if (!soundOn || !powered || !playing) {
      synthRef.current?.stop();
      return;
    }
    if (!synthRef.current) {
      synthRef.current = new BansuriSynth();
    }
    synthRef.current.start(trackIdx);
  }, [soundOn, powered, playing, trackIdx]);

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

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    if (next) {
      if (!powered) setPowered(true);
      if (!playing) setPlaying(true);
      if (!synthRef.current) {
        synthRef.current = new BansuriSynth();
      }
      synthRef.current.start(trackIdx);
    } else {
      synthRef.current?.stop();
    }
    triggerTx();
  };

  const changeTrack = (dir: -1 | 1) => {
    if (!powered) return;
    const nextIdx = (trackIdx + dir + DEMO_TRACKS.length) % DEMO_TRACKS.length;
    setTrackIdx(nextIdx);
    setElapsed(0);
    if (soundOn && playing) {
      synthRef.current?.switchTrack(nextIdx);
    }
    triggerTx();
  };

  const progressPct = Math.min(100, (elapsed / track.durationSec) * 100);

  return (
    <div className="esp-sim" aria-label="Interactive ESP32 Keychain TFT Simulator">
      <div className="esp-sim-top">
        <span className="esp-sim-title">
          <span className={`esp-led${powered ? ' is-on' : ''}${txPulse ? ' is-tx' : ''}`} />
          ESP32 TFT
        </span>

        <div className="esp-top-btns">
          <button
            type="button"
            className={`esp-sound-btn${soundOn ? ' is-on' : ''}`}
            onClick={toggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute Krishna flute audio' : 'Play Krishna flute audio'}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
              {soundOn ? (
                <>
                  <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14" />
                </>
              ) : (
                <>
                  <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                  <path d="m22 9-6 6M16 9l6 6" />
                </>
              )}
            </svg>
            <span>{soundOn ? 'Flute ON' : 'Flute'}</span>
          </button>

          <button
            type="button"
            className={`esp-power-btn${powered ? ' is-on' : ''}`}
            onClick={() => {
              setPowered((p) => !p);
              triggerTx();
            }}
          >
            {powered ? 'Power ON' : 'Power OFF'}
          </button>
        </div>
      </div>

      <div className={`esp-tft${powered ? '' : ' is-off'}`}>
        {powered ? (
          <>
            <div className="esp-tft-status">
              <span>{txPulse ? 'SPI: SYNC' : playing ? 'SPI: LIVE' : 'SPI: IDLE'}</span>
              <span>
                {soundOn && playing ? 'BANSURI AUDIO' : `${trackIdx + 1}/${DEMO_TRACKS.length}`}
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
              <button
                type="button"
                className="esp-hw-btn"
                onClick={() => changeTrack(-1)}
                aria-label="Previous demo track"
              >
                ‹‹ Prev
              </button>
              <button
                type="button"
                className="esp-hw-btn is-primary"
                onClick={() => {
                  const nextPlaying = !playing;
                  setPlaying(nextPlaying);
                  if (nextPlaying && !soundOn) {
                    setSoundOn(true);
                    if (!synthRef.current) {
                      synthRef.current = new BansuriSynth();
                    }
                    synthRef.current.start(trackIdx);
                  }
                  triggerTx();
                }}
              >
                {playing ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                className="esp-hw-btn"
                onClick={() => changeTrack(1)}
                aria-label="Next demo track"
              >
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

      <p className="esp-sim-note">
        {soundOn && powered && playing
          ? `Playing Krishna Flute · ${track.raagLabel} (Web Audio)`
          : 'Tap "Flute" to hear Krishna bansuri preview'}
      </p>
    </div>
  );
}
