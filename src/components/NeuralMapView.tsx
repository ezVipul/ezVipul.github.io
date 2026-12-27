import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { portfolio, type MapNode } from '../data/portfolio';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';

interface NeuralMapViewProps {
  onExitToStandard: (sectionId?: string) => void;
  onOpenProject: (projectId: string) => void;
}

type GroupFilter = 'All' | MapNode['group'];
type LayoutPreset = 'orbit' | 'matrix';
type RatioMode = 'auto' | 'wide' | 'tall';
type EffectiveRatio = 'wide' | 'tall';

interface Point {
  x: number;
  y: number;
}

interface ViewConfig {
  width: number;
  height: number;
  centerX: number;
  centerY: number;
  ringRadii: [number, number, number];
  tickRadius: number;
  tickCount: number;
}

const WIDE_CONFIG: ViewConfig = {
  width: 1000,
  height: 560,
  centerX: 500,
  centerY: 280,
  ringRadii: [118, 224, 344],
  tickRadius: 224,
  tickCount: 72,
};

const TALL_CONFIG: ViewConfig = {
  width: 400,
  height: 820,
  centerX: 200,
  centerY: 344,
  ringRadii: [84, 146, 228],
  tickRadius: 146,
  tickCount: 48,
};

const WIDE_ORBIT_LAYOUT: Record<string, Point> = {
  vipul: { x: 500, y: 280 },
  'esp32-keychain': { x: 375, y: 122 },
  portfolio: { x: 625, y: 122 },
  'gl-bajaj': { x: 242, y: 162 },
  'dav-12': { x: 132, y: 286 },
  'ggps-10': { x: 215, y: 432 },
  certificates: { x: 300, y: 295 },
  'web-skills': { x: 385, y: 462 },
  hosting: { x: 615, y: 462 },
  github: { x: 758, y: 164 },
  linkedin: { x: 856, y: 292 },
  resume: { x: 760, y: 422 },
};

const WIDE_MATRIX_LAYOUT: Record<string, Point> = {
  vipul: { x: 500, y: 280 },
  'gl-bajaj': { x: 170, y: 135 },
  'dav-12': { x: 170, y: 280 },
  'ggps-10': { x: 170, y: 425 },
  'esp32-keychain': { x: 365, y: 115 },
  portfolio: { x: 635, y: 115 },
  certificates: { x: 335, y: 280 },
  'web-skills': { x: 365, y: 445 },
  hosting: { x: 635, y: 445 },
  github: { x: 830, y: 135 },
  linkedin: { x: 830, y: 280 },
  resume: { x: 830, y: 425 },
};

const TALL_ORBIT_LAYOUT: Record<string, Point> = {
  vipul: { x: 200, y: 344 },
  'esp32-keychain': { x: 112, y: 84 },
  portfolio: { x: 288, y: 84 },
  'gl-bajaj': { x: 84, y: 200 },
  certificates: { x: 316, y: 200 },
  'dav-12': { x: 96, y: 492 },
  'ggps-10': { x: 304, y: 492 },
  'web-skills': { x: 102, y: 604 },
  hosting: { x: 298, y: 604 },
  github: { x: 76, y: 712 },
  linkedin: { x: 200, y: 730 },
  resume: { x: 324, y: 712 },
};

const TALL_MATRIX_LAYOUT: Record<string, Point> = {
  vipul: { x: 200, y: 344 },
  'esp32-keychain': { x: 104, y: 84 },
  portfolio: { x: 296, y: 84 },
  'gl-bajaj': { x: 104, y: 204 },
  certificates: { x: 296, y: 204 },
  'dav-12': { x: 104, y: 490 },
  'ggps-10': { x: 296, y: 490 },
  'web-skills': { x: 104, y: 604 },
  hosting: { x: 296, y: 604 },
  github: { x: 76, y: 718 },
  linkedin: { x: 200, y: 718 },
  resume: { x: 324, y: 718 },
};

// Deterministic subtle star-dust constellation points (zero jitter)
const WIDE_STARS: Array<[number, number, number]> = [
  [74, 62, 1.3], [148, 94, 0.9], [202, 54, 1.1], [312, 68, 0.8], [452, 42, 1.2],
  [568, 56, 0.9], [682, 48, 1.4], [812, 74, 1.0], [918, 62, 1.2], [944, 178, 0.9],
  [922, 368, 1.3], [898, 496, 1.0], [790, 520, 0.8], [678, 528, 1.1], [520, 524, 1.0],
  [308, 514, 1.2], [108, 494, 1.0], [64, 378, 0.9], [52, 212, 1.2], [98, 152, 0.8],
  [272, 224, 0.8], [438, 198, 0.9], [568, 202, 0.8], [692, 232, 1.0], [436, 364, 0.9],
  [564, 358, 0.8], [688, 344, 0.9], [262, 376, 0.8], [730, 108, 0.8], [336, 408, 0.7],
];

const TALL_STARS: Array<[number, number, number]> = [
  [32, 42, 1.1], [202, 36, 1.2], [362, 56, 1.0], [42, 148, 0.9], [358, 156, 1.1],
  [28, 286, 1.0], [186, 238, 0.8], [366, 304, 1.2], [58, 384, 0.9], [344, 396, 0.8],
  [24, 444, 1.0], [374, 456, 0.9], [200, 520, 0.8], [36, 562, 1.1], [364, 578, 0.9],
  [200, 640, 0.9], [30, 682, 0.8], [370, 678, 1.0], [134, 792, 1.1], [282, 796, 0.9],
];

function getPresetPositions(
  nodes: MapNode[],
  ratio: EffectiveRatio,
  preset: LayoutPreset,
): Record<string, Point> {
  const source =
    ratio === 'tall'
      ? preset === 'orbit'
        ? TALL_ORBIT_LAYOUT
        : TALL_MATRIX_LAYOUT
      : preset === 'orbit'
        ? WIDE_ORBIT_LAYOUT
        : WIDE_MATRIX_LAYOUT;
  return Object.fromEntries(nodes.map((n) => [n.id, source[n.id] ?? { x: n.x, y: n.y }]));
}

function buildTicks(config: ViewConfig) {
  const stepDeg = 360 / config.tickCount;
  return Array.from({ length: config.tickCount }, (_, i) => {
    const angle = (i * stepDeg * Math.PI) / 180;
    const isMajor = i % 6 === 0;
    const rInner = config.tickRadius - (isMajor ? 8 : 3);
    const rOuter = config.tickRadius + (isMajor ? 8 : 3);
    return {
      i,
      isMajor,
      x1: config.centerX + Math.cos(angle) * rInner,
      y1: config.centerY + Math.sin(angle) * rInner,
      x2: config.centerX + Math.cos(angle) * rOuter,
      y2: config.centerY + Math.sin(angle) * rOuter,
    };
  });
}

function buildCurvePath(from: MapNode, to: MapNode, centerX: number, centerY: number): string {
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = -dy / dist;
  const ny = dx / dist;
  const toCenter = (mx - centerX) * nx + (my - centerY) * ny;
  const sign = toCenter >= 0 ? 1 : -1;
  const curve = Math.min(34, dist * 0.14) * sign;
  const cx = mx + nx * curve;
  const cy = my + ny * curve;
  return `M ${from.x.toFixed(1)} ${from.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
}

function NodeIcon({ id, group }: { id: string; group: MapNode['group'] }) {
  if (id === 'esp32-keychain') {
    return (
      <g stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="-5.5" y="-5.5" width="11" height="11" rx="1.5" />
        <rect x="-2" y="-2" width="4" height="4" />
        <path d="M-3 -8V-5.5M0 -8V-5.5M3 -8V-5.5M-3 5.5V8M0 5.5V8M3 5.5V8M-8 -3H-5.5M-8 0H-5.5M-8 3H-5.5M5.5 -3H8M5.5 0H8M5.5 3H8" />
      </g>
    );
  }
  if (id === 'certificates') {
    return (
      <g stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="0" cy="-2" r="4.8" />
        <path d="M-2.6 2.1L-3.8 8L0 6L3.8 8L2.6 2.1" />
      </g>
    );
  }
  if (id === 'portfolio') {
    return (
      <g stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="-7" y="-5.5" width="14" height="11" rx="1.8" />
        <path d="M-7 -2H7M-4.5 -3.7H-4.4M-2 -3.7H-1.9" />
      </g>
    );
  }
  if (id === 'web-skills') {
    return (
      <g stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-3.5 -4L-7.5 0L-3.5 4M3.5 -4L7.5 0L3.5 4M1.5 -5.5L-1.5 5.5" />
      </g>
    );
  }
  if (id === 'hosting') {
    return (
      <g stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="-4" cy="-4.5" r="2" />
        <circle cx="-4" cy="4.5" r="2" />
        <circle cx="4.5" cy="-1.5" r="2" />
        <path d="M-4 -2.5V2.5M4.5 0.5C4.5 3 1.5 4.5 -2 4.5" />
      </g>
    );
  }
  if (id === 'resume') {
    return (
      <g stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-4.5 -6.5H2L5.5 -3V6.5H-4.5Z" />
        <path d="M2 -6.5V-3H5.5M-2.2 0.5H3.2M-2.2 3.3H1.8" />
      </g>
    );
  }
  if (id === 'github' || id === 'linkedin') {
    return (
      <g stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-4.5 4.5L4.5 -4.5M4.5 -4.5H-1.5M4.5 -4.5V1.5" />
      </g>
    );
  }
  if (group === 'Education') {
    return (
      <g stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-8 -1L0 -5L8 -1L0 3Z" />
        <path d="M-4.8 0.8V4.6C-2.5 6.4 2.5 6.4 4.8 4.6V0.8M8 -1V4.5" />
      </g>
    );
  }
  return <circle r="4" fill="currentColor" />;
}

export function NeuralMapView({ onExitToStandard, onOpenProject }: NeuralMapViewProps) {
  const initialNodes = portfolio.mapNodes;
  const [selectedId, setSelectedId] = useState<string>('vipul');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('All');
  const [preset, setPreset] = useState<LayoutPreset>('orbit');
  const [ratioMode, setRatioMode] = useState<RatioMode>('auto');
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false,
  );
  const [zoom, setZoom] = useState<number>(1);

  const effectiveRatio: EffectiveRatio =
    ratioMode === 'auto' ? (isMobileViewport ? 'tall' : 'wide') : ratioMode;
  const isTall = effectiveRatio === 'tall';
  const viewConfig = isTall ? TALL_CONFIG : WIDE_CONFIG;
  const stars = isTall ? TALL_STARS : WIDE_STARS;
  const ticks = useMemo(() => buildTicks(viewConfig), [viewConfig]);

  const [positions, setPositions] = useState<Record<string, Point>>(() =>
    getPresetPositions(initialNodes, isMobileViewport ? 'tall' : 'wide', 'orbit'),
  );

  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef<{ id: string; moved: boolean } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (event: MediaQueryListEvent) => setIsMobileViewport(event.matches);
    setIsMobileViewport(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    setPositions(getPresetPositions(initialNodes, effectiveRatio, preset));
  }, [initialNodes, effectiveRatio, preset]);

  const nodes = useMemo(
    () =>
      initialNodes.map((n) => ({
        ...n,
        x: positions[n.id]?.x ?? n.x,
        y: positions[n.id]?.y ?? n.y,
      })),
    [initialNodes, positions],
  );

  const nodeMap = useMemo(() => {
    const map = new Map<string, MapNode>();
    nodes.forEach((node) => map.set(node.id, node));
    return map;
  }, [nodes]);

  const groupCounts = useMemo(() => {
    const counts: Record<GroupFilter, number> = {
      All: initialNodes.length,
      Profile: 0,
      Education: 0,
      Project: 0,
      Skills: 0,
      Link: 0,
    };
    initialNodes.forEach((n) => {
      counts[n.group] += 1;
    });
    return counts;
  }, [initialNodes]);

  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ key: string; from: MapNode; to: MapNode; path: string }> = [];
    for (const node of nodes) {
      for (const targetId of node.connectedTo) {
        const target = nodeMap.get(targetId);
        if (!target) continue;
        const pairKey = [node.id, target.id].sort().join('--');
        if (seen.has(pairKey)) continue;
        seen.add(pairKey);
        list.push({
          key: pairKey,
          from: node,
          to: target,
          path: buildCurvePath(node, target, viewConfig.centerX, viewConfig.centerY),
        });
      }
    }
    return list;
  }, [nodes, nodeMap, viewConfig.centerX, viewConfig.centerY]);

  const activeNodeId = hoveredId ?? selectedId;
  const selectedNode = nodeMap.get(selectedId) ?? nodes[0];
  const coreNode = nodeMap.get('vipul') ?? { x: viewConfig.centerX, y: viewConfig.centerY };

  const handlePointerDown = (event: PointerEvent<SVGGElement>, id: string) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { id, moved: false };
    setSelectedId(id);
  };

  const handlePointerMove = (event: PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const rawX = ((event.clientX - rect.left) / rect.width) * viewConfig.width;
    const rawY = ((event.clientY - rect.top) / rect.height) * viewConfig.height;
    const padX = isTall ? 52 : 64;
    const x = Math.max(padX, Math.min(viewConfig.width - padX, rawX));
    const y = Math.max(48, Math.min(viewConfig.height - 64, rawY));
    const id = dragRef.current.id;
    dragRef.current.moved = true;
    setPositions((prev) => ({ ...prev, [id]: { x, y } }));
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const resetLayout = () => {
    setZoom(1);
    setGroupFilter('All');
    setRatioMode('auto');
    setPreset('orbit');
    setPositions(getPresetPositions(initialNodes, isMobileViewport ? 'tall' : 'wide', 'orbit'));
  };

  const handleAction = (node: MapNode) => {
    if (!node.action) return;
    if (node.action.type === 'view') {
      onExitToStandard();
    } else if (node.action.type === 'section') {
      onExitToStandard(node.action.target);
    } else if (node.action.type === 'project') {
      onOpenProject(node.action.target);
    } else if (node.action.type === 'external') {
      window.open(node.action.target, '_blank', 'noopener,noreferrer');
    }
  };

  const svgStyle = isTall
    ? {
        width: `${Math.round(zoom * 100)}%`,
        maxWidth: `${Math.round(480 * zoom)}px`,
        minWidth: 0,
        aspectRatio: `${viewConfig.width} / ${viewConfig.height}`,
      }
    : {
        width: `${Math.round(zoom * 100)}%`,
        minWidth: `${Math.round(720 * zoom)}px`,
        aspectRatio: `${viewConfig.width} / ${viewConfig.height}`,
      };

  return (
    <section className="neural-shell" aria-label="Career Trajectory">
      <div className="neural-topbar">
        <div className="neural-topbar-title">
          <span className="status-dot" aria-hidden="true" />
          <span>
            <strong>Career Trajectory</strong> · {nodes.length} Connected Items
          </span>
        </div>

        <div className="neural-topbar-actions">
          <div className="preset-toggle" role="group" aria-label="View ratio">
            {(['auto', 'wide', 'tall'] as RatioMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                className={`preset-btn${ratioMode === mode ? ' is-active' : ''}`}
                aria-pressed={ratioMode === mode}
                onClick={() => {
                  setRatioMode(mode);
                  setZoom(1);
                }}
              >
                {mode === 'auto' ? 'Auto' : mode === 'wide' ? 'Wide' : 'Tall'}
              </button>
            ))}
          </div>

          <div className="preset-toggle" role="group" aria-label="Layout style">
            <button
              type="button"
              className={`preset-btn${preset === 'orbit' ? ' is-active' : ''}`}
              aria-pressed={preset === 'orbit'}
              onClick={() => setPreset('orbit')}
            >
              Orbit
            </button>
            <button
              type="button"
              className={`preset-btn${preset === 'matrix' ? ' is-active' : ''}`}
              aria-pressed={preset === 'matrix'}
              onClick={() => setPreset('matrix')}
            >
              Grid
            </button>
          </div>

          <button type="button" className="filter-tab" onClick={resetLayout}>
            Reset
          </button>

          <button
            type="button"
            className="btn btn-cta neural-exit-btn"
            onClick={() => onExitToStandard()}
          >
            Back to Overview
          </button>
        </div>
      </div>

      <div className="neural-filter-bar" role="tablist" aria-label="Highlight group">
        {(['All', 'Education', 'Project', 'Skills', 'Link'] as GroupFilter[]).map((g) => (
          <button
            key={g}
            type="button"
            role="tab"
            aria-selected={groupFilter === g}
            className={`filter-tab${groupFilter === g ? ' is-active' : ''}`}
            onClick={() => setGroupFilter(g)}
          >
            {g === 'All' ? `All (${groupCounts.All})` : `${g} (${groupCounts[g]})`}
          </button>
        ))}
      </div>

      <p className="neural-mobile-hint">
        {isTall
          ? 'Fitted for mobile — tap any medallion to inspect, drag to rearrange, or switch to Wide.'
          : 'Wide view active — swipe sideways to pan, tap Tall for portrait fit, or drag any medallion.'}
      </p>

      <div className="neural-workspace">
        <div className={`neural-canvas-frame${isTall ? ' is-tall' : ' is-wide'}`}>
          <div className={`neural-canvas-wrap${isTall ? ' is-tall' : ' is-wide'}`}>
            <svg
              ref={svgRef}
              className={`neural-svg${isTall ? ' is-tall' : ' is-wide'}`}
              style={svgStyle}
              viewBox={`0 0 ${viewConfig.width} ${viewConfig.height}`}
              role="img"
              aria-label="Career Trajectory connecting Vipul Kumar's portrait, education, projects, certificates, skills, and links"
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <defs>
                <linearGradient id="activeEdgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#d4a154" />
                  <stop offset="50%" stopColor="#f7e3bd" />
                  <stop offset="100%" stopColor="#d4a154" />
                </linearGradient>

                <radialGradient id="coreAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(212, 161, 84, 0.34)" />
                  <stop offset="55%" stopColor="rgba(212, 161, 84, 0.08)" />
                  <stop offset="100%" stopColor="rgba(212, 161, 84, 0)" />
                </radialGradient>

                <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(229, 185, 114, 0.28)" />
                  <stop offset="100%" stopColor="rgba(212, 161, 84, 0)" />
                </radialGradient>

                <filter id="goldEdgeGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="3.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <clipPath id="vipulPortraitClip">
                  <circle cx="0" cy="0" r="31" />
                </clipPath>
              </defs>

              {/* Star-dust constellation background */}
              <g className="astrolabe-stars" aria-hidden="true">
                {stars.map(([sx, sy, sr], idx) => (
                  <circle
                    key={idx}
                    cx={sx}
                    cy={sy}
                    r={sr}
                    fill={idx % 3 === 0 ? '#e5b972' : '#f2ece4'}
                    opacity={idx % 2 === 0 ? 0.42 : 0.22}
                  />
                ))}
              </g>

              {/* Astrolabe crosshair axes */}
              <g stroke="rgba(242, 236, 228, 0.055)" strokeWidth="1" aria-hidden="true">
                <line
                  x1={viewConfig.centerX}
                  y1="18"
                  x2={viewConfig.centerX}
                  y2={viewConfig.height - 18}
                  strokeDasharray="3 7"
                />
                <line
                  x1="28"
                  y1={viewConfig.centerY}
                  x2={viewConfig.width - 28}
                  y2={viewConfig.centerY}
                  strokeDasharray="3 7"
                />
                {!isTall && (
                  <>
                    <line x1="250" y1="30" x2="750" y2="530" opacity="0.5" />
                    <line x1="750" y1="30" x2="250" y2="530" opacity="0.5" />
                  </>
                )}
              </g>

              {/* Concentric orbital rings & degree compass ticks */}
              <g aria-hidden="true">
                <circle
                  cx={viewConfig.centerX}
                  cy={viewConfig.centerY}
                  r={viewConfig.ringRadii[0]}
                  fill="none"
                  stroke="rgba(212,161,84,0.18)"
                  strokeDasharray="5 7"
                  className={isTall ? 'orbit-ring-tall-slow' : 'orbit-ring-slow'}
                />
                <circle
                  cx={viewConfig.centerX}
                  cy={viewConfig.centerY}
                  r={viewConfig.ringRadii[1]}
                  fill="none"
                  stroke="rgba(242,236,228,0.08)"
                />
                <circle
                  cx={viewConfig.centerX}
                  cy={viewConfig.centerY}
                  r={viewConfig.ringRadii[2]}
                  fill="none"
                  stroke="rgba(212,161,84,0.11)"
                  strokeDasharray="2 10"
                  className={isTall ? 'orbit-ring-tall-reverse' : 'orbit-ring-reverse'}
                />
                {ticks.map((t) => (
                  <line
                    key={t.i}
                    x1={t.x1}
                    y1={t.y1}
                    x2={t.x2}
                    y2={t.y2}
                    stroke={t.isMajor ? 'rgba(212,161,84,0.34)' : 'rgba(242,236,228,0.1)'}
                    strokeWidth={t.isMajor ? 1.2 : 0.8}
                  />
                ))}
                <text x={viewConfig.centerX} y="26" className="compass-label">
                  0° · NORTH
                </text>
                <text x={viewConfig.centerX} y={viewConfig.height - 14} className="compass-label">
                  180° · SOUTH
                </text>
                {!isTall && (
                  <>
                    <text x="36" y={viewConfig.centerY + 4} className="compass-label" style={{ textAnchor: 'start' }}>
                      270°
                    </text>
                    <text
                      x={viewConfig.width - 36}
                      y={viewConfig.centerY + 4}
                      className="compass-label"
                      style={{ textAnchor: 'end' }}
                    >
                      90°
                    </text>
                  </>
                )}
              </g>

              {/* Warm ambient halo behind active node & portrait core */}
              <circle cx={selectedNode.x} cy={selectedNode.y} r="78" fill="url(#nodeGlow)" pointerEvents="none" />
              <circle cx={coreNode.x} cy={coreNode.y} r="105" fill="url(#coreAura)" pointerEvents="none" />

              {/* Curved Bezier edges + soft glow + travelling light particles */}
              {edges.map(({ key, from, to, path }) => {
                const isActive = from.id === activeNodeId || to.id === activeNodeId;
                const isDim =
                  groupFilter !== 'All' && from.group !== groupFilter && to.group !== groupFilter;

                return (
                  <g key={key}>
                    <path
                      d={path}
                      fill="none"
                      className={`graph-edge${isActive ? ' is-active' : ''}${isDim ? ' is-dim' : ''}`}
                      filter={isActive ? 'url(#goldEdgeGlow)' : undefined}
                    />
                    {isActive && !isDim && (
                      <circle r="3" fill="#f7e3bd" className="edge-pulse-bead">
                        <animateMotion dur="2.6s" repeatCount="indefinite" path={path} />
                      </circle>
                    )}
                  </g>
                );
              })}

              {/* Medallion Nodes */}
              {nodes.map((node) => {
                const isCore = node.group === 'Profile';
                const isSelected = node.id === selectedId;
                const isHovered = node.id === hoveredId;
                const isConnectedToActive =
                  activeNodeId === node.id ||
                  (nodeMap.get(activeNodeId)?.connectedTo.includes(node.id) ?? false);
                const isDim = groupFilter !== 'All' && node.group !== groupFilter;
                const pillWidth = Math.max(
                  96,
                  node.label.length * (isCore ? 8.2 : 7.3) + 22,
                  node.sublabel.length * 5.8 + 22,
                );

                if (isCore) {
                  return (
                    <g
                      key={node.id}
                      className={`graph-node is-core${isSelected ? ' is-selected' : ''}${isDim ? ' is-dim' : ''}`}
                      transform={`translate(${node.x}, ${node.y})`}
                      role="button"
                      tabIndex={0}
                      aria-label={`${node.label}: ${node.sublabel}`}
                      aria-pressed={isSelected}
                      onMouseEnter={() => setHoveredId(node.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onPointerDown={(event) => handlePointerDown(event, node.id)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          setSelectedId(node.id);
                        }
                      }}
                    >
                      <circle r="44" className="core-spin-ring" />
                      <circle r="36" className="core-outer-ring" />
                      <image
                        href={portfolio.profile.portrait}
                        x="-31"
                        y="-31"
                        width="62"
                        height="62"
                        preserveAspectRatio="xMidYMid slice"
                        clipPath="url(#vipulPortraitClip)"
                      />
                      <circle r="31" fill="none" stroke="rgba(229,185,114,0.65)" strokeWidth="1.5" />
                      <g transform="translate(0, 56)">
                        <rect
                          x={-pillWidth / 2}
                          y="-11"
                          width={pillWidth}
                          height="34"
                          rx="4"
                          className="node-pill-bg is-core"
                        />
                        <text y="2" className="graph-node-label is-core">
                          {node.label}
                        </text>
                        <text y="16" className="graph-node-sub">
                          {node.sublabel}
                        </text>
                      </g>
                    </g>
                  );
                }

                return (
                  <g
                    key={node.id}
                    className={`graph-node group-${node.group.toLowerCase()}${isSelected ? ' is-selected' : ''}${isHovered ? ' is-hovered' : ''}${isConnectedToActive ? ' is-linked' : ''}${isDim ? ' is-dim' : ''}`}
                    transform={`translate(${node.x}, ${node.y})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.label}: ${node.sublabel}`}
                    aria-pressed={isSelected}
                    onMouseEnter={() => setHoveredId(node.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onPointerDown={(event) => handlePointerDown(event, node.id)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        setSelectedId(node.id);
                      }
                    }}
                  >
                    <circle r="27" className="node-halo-ring" />
                    <circle r="20" className="graph-node-ring" />
                    <g className="graph-node-icon">
                      <NodeIcon id={node.id} group={node.group} />
                    </g>
                    <g transform="translate(0, 38)">
                      <rect
                        x={-pillWidth / 2}
                        y="-10"
                        width={pillWidth}
                        height="31"
                        rx="4"
                        className={`node-pill-bg${isSelected || isHovered ? ' is-active' : ''}`}
                      />
                      <text y="2" className="graph-node-label">
                        {node.label}
                      </text>
                      <text y="14.5" className="graph-node-sub">
                        {node.sublabel}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Floating Zoom Dock */}
          <div className="map-zoom-dock" aria-label="Zoom controls">
            <button
              type="button"
              className="map-zoom-btn"
              onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
              aria-label="Zoom out"
            >
              −
            </button>
            <button
              type="button"
              className="map-zoom-readout tabular"
              onClick={() => setZoom(1)}
              aria-label="Fit view to 100%"
              title="Fit view (100%)"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              className="map-zoom-btn"
              onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
              aria-label="Zoom in"
            >
              +
            </button>
          </div>

          <div className="map-legend" aria-hidden="true">
            <span>
              <i className="legend-dot is-gold" /> Active path
            </span>
            <span>
              <i className="legend-dot is-ring" /> Drag any medallion
            </span>
          </div>
        </div>

        <aside className="neural-inspector hud-frame" aria-live="polite">
          <span className="hud-corner hud-corner-tl" aria-hidden="true" />
          <span className="hud-corner hud-corner-tr" aria-hidden="true" />
          <span className="hud-corner hud-corner-bl" aria-hidden="true" />
          <span className="hud-corner hud-corner-br" aria-hidden="true" />

          <div>
            <div className="inspector-header">
              <div className="inspector-id">
                <span className="inspector-group-badge">
                  <span className="inspector-icon-sm">
                    <svg width="16" height="16" viewBox="-10 -10 20 20" aria-hidden="true">
                      <NodeIcon id={selectedNode.id} group={selectedNode.group} />
                    </svg>
                  </span>
                  {selectedNode.group}
                </span>
                <span className="inspector-status">{selectedNode.status}</span>
              </div>
              <h2 className="inspector-title">{selectedNode.label}</h2>
              <span className="font-mono-meta" style={{ color: 'var(--ink-subtle)' }}>
                {selectedNode.sublabel}
              </span>
            </div>

            <p className="inspector-summary">{selectedNode.summary}</p>

            <ul className="inspector-list">
              {selectedNode.details.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>

            <div className="inspector-connections">
              <span className="font-mono-meta" style={{ color: 'var(--ink-subtle)' }}>
                Connected ({selectedNode.connectedTo.length})
              </span>
              <div className="inspector-chip-row">
                {selectedNode.connectedTo.map((targetId) => {
                  const target = nodeMap.get(targetId);
                  if (!target) return null;
                  return (
                    <button
                      key={targetId}
                      type="button"
                      className="inspector-node-btn"
                      onMouseEnter={() => setHoveredId(targetId)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => setSelectedId(targetId)}
                    >
                      {target.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {selectedNode.action && (
            <button
              type="button"
              className="btn btn-cta"
              style={{ width: '100%' }}
              onClick={() => handleAction(selectedNode)}
            >
              {selectedNode.action.label}
              {selectedNode.action.type === 'external' ? (
                <ArrowUpRightIcon size={13} />
              ) : (
                <ArrowRightIcon size={13} />
              )}
            </button>
          )}
        </aside>
      </div>

      <div className="neural-quick-rail" aria-label="Quick selection buttons">
        {nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            className={`filter-tab${selectedId === node.id ? ' is-active' : ''}`}
            onMouseEnter={() => setHoveredId(node.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => setSelectedId(node.id)}
          >
            {node.label}
          </button>
        ))}
      </div>
    </section>
  );
}
