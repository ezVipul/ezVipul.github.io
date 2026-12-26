import { useState } from 'react';

interface BlockStage {
  id: string;
  label: string;
  short: string;
  role: string;
  signals: string;
}

const STAGES: BlockStage[] = [
  {
    id: 'spotify',
    label: 'Smartphone / Spotify App',
    short: 'Source',
    role: 'Plays music and exposes current playback metadata (track title and artist name).',
    signals: 'Track metadata stream',
  },
  {
    id: 'interface',
    label: 'Wireless / Software Interface',
    short: 'Link',
    role: 'Fetches playback updates and transfers formatted data to the ESP32 controller.',
    signals: 'Configured wireless / API link',
  },
  {
    id: 'esp32',
    label: 'ESP32 Microcontroller',
    short: 'MCU',
    role: 'Main processing unit that validates received track data, formats text, and triggers refreshes on track changes.',
    signals: 'GPIO · Timers · Memory',
  },
  {
    id: 'spi',
    label: 'SPI Display Interface',
    short: 'Bus',
    role: 'Synchronous serial interface sending commands and pixel data from the ESP32 to the TFT controller.',
    signals: 'SCLK · MOSI · CS · DC · RST · BL',
  },
  {
    id: 'tft',
    label: 'TFT Display Module',
    short: 'Output',
    role: 'Compact colour LCD screen presenting the currently playing song details (or waiting status when disconnected).',
    signals: 'VCC · GND · Backlight',
  },
];

export function Esp32BlockDiagram() {
  const [activeId, setActiveId] = useState<string>('esp32');
  const active = STAGES.find((s) => s.id === activeId) ?? STAGES[0];

  return (
    <div className="block-diag" aria-label="Interactive ESP32 system block diagram">
      <div className="block-diag-hint">Click any stage to inspect its role (from report Figure 3.1):</div>

      <div className="block-diag-row" role="tablist" aria-label="System stages">
        {STAGES.map((stage, idx) => (
          <div key={stage.id} className="block-diag-step">
            <button
              type="button"
              role="tab"
              aria-selected={stage.id === activeId}
              className={`block-diag-node${stage.id === activeId ? ' is-active' : ''}`}
              onClick={() => setActiveId(stage.id)}
            >
              <span className="block-diag-num">{stage.short}</span>
              <span className="block-diag-label">{stage.label}</span>
            </button>
            {idx < STAGES.length - 1 && (
              <span className="block-diag-arrow" aria-hidden="true">
                →
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="block-diag-detail" role="tabpanel">
        <div className="block-diag-detail-head">
          <strong>{active.label}</strong>
          <span className="block-diag-signal">{active.signals}</span>
        </div>
        <p>{active.role}</p>
      </div>
    </div>
  );
}
