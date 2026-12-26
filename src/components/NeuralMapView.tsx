import { useMemo, useRef, useState, type PointerEvent } from 'react';
import { portfolio, type MapNode } from '../data/portfolio';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';

interface NeuralMapViewProps {
  onExitToStandard: (sectionId?: string) => void;
  onOpenProject: (projectId: string) => void;
}

type GroupFilter = 'All' | MapNode['group'];

export function NeuralMapView({ onExitToStandard, onOpenProject }: NeuralMapViewProps) {
  const initialNodes = portfolio.mapNodes;
  const [selectedId, setSelectedId] = useState<string>('vipul');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('All');
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(() =>
    Object.fromEntries(initialNodes.map((n) => [n.id, { x: n.x, y: n.y }])),
  );

  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef<{ id: string; moved: boolean } | null>(null);

  const nodes = useMemo(
    () => initialNodes.map((n) => ({ ...n, x: positions[n.id]?.x ?? n.x, y: positions[n.id]?.y ?? n.y })),
    [initialNodes, positions],
  );

  const nodeMap = useMemo(() => {
    const map = new Map<string, MapNode>();
    nodes.forEach((node) => map.set(node.id, node));
    return map;
  }, [nodes]);

  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ key: string; from: MapNode; to: MapNode }> = [];
    for (const node of nodes) {
      for (const targetId of node.connectedTo) {
        const target = nodeMap.get(targetId);
        if (!target) continue;
        const pairKey = [node.id, target.id].sort().join('--');
        if (seen.has(pairKey)) continue;
        seen.add(pairKey);
        list.push({ key: pairKey, from: node, to: target });
      }
    }
    return list;
  }, [nodes, nodeMap]);

  const activeNodeId = hoveredId ?? selectedId;
  const selectedNode = nodeMap.get(selectedId) ?? nodes[0];

  const handlePointerDown = (event: PointerEvent<SVGGElement>, id: string) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { id, moved: false };
    setSelectedId(id);
  };

  const handlePointerMove = (event: PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = Math.max(55, Math.min(945, ((event.clientX - rect.left) / rect.width) * 1000));
    const y = Math.max(45, Math.min(505, ((event.clientY - rect.top) / rect.height) * 560));
    const id = dragRef.current.id;
    dragRef.current.moved = true;
    setPositions((prev) => ({ ...prev, [id]: { x, y } }));
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const resetLayout = () => {
    setPositions(Object.fromEntries(initialNodes.map((n) => [n.id, { x: n.x, y: n.y }])));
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

  return (
    <section className="neural-shell" aria-label="Interactive Map">
      <div className="neural-topbar">
        <span>
          <strong>Interactive Map</strong> · Drag any node or click to inspect
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
          <button type="button" className="filter-tab" onClick={resetLayout}>
            Reset Layout
          </button>
          <button
            type="button"
            className="btn btn-cta"
            style={{ minHeight: '2.15rem', padding: '0.3rem 0.78rem', fontSize: '0.72rem' }}
            onClick={() => onExitToStandard()}
          >
            Back to Overview
          </button>
        </div>
      </div>

      <div className="neural-filter-bar" role="tablist" aria-label="Highlight map group">
        {(['All', 'Profile', 'Education', 'Project', 'Skills', 'Link'] as GroupFilter[]).map((g) => (
          <button
            key={g}
            type="button"
            role="tab"
            aria-selected={groupFilter === g}
            className={`filter-tab${groupFilter === g ? ' is-active' : ''}`}
            onClick={() => setGroupFilter(g)}
          >
            {g}
          </button>
        ))}
      </div>

      <p className="neural-mobile-hint">
        Swipe sideways on the map, drag any dot, or tap a quick button below.
      </p>

      <div className="neural-workspace">
        <div className="neural-canvas-wrap">
          <svg
            ref={svgRef}
            className="neural-svg"
            viewBox="0 0 1000 560"
            role="img"
            aria-label="Interactive draggable map connecting Vipul Kumar's education, projects, certificates, skills, and links"
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <defs>
              <linearGradient id="activeEdgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d4a154" />
                <stop offset="100%" stopColor="#f2ece4" />
              </linearGradient>
            </defs>

            <circle cx="500" cy="280" r="115" fill="none" stroke="rgba(212,161,84,0.16)" strokeDasharray="4 6" />
            <circle cx="500" cy="280" r="225" fill="none" stroke="rgba(242,236,228,0.08)" strokeDasharray="2 8" />
            <circle cx="500" cy="280" r="345" fill="none" stroke="rgba(242,236,228,0.05)" />

            {edges.map(({ key, from, to }) => {
              const isActive = from.id === activeNodeId || to.id === activeNodeId;
              const isDim =
                groupFilter !== 'All' && from.group !== groupFilter && to.group !== groupFilter;
              return (
                <line
                  key={key}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  className={`graph-edge${isActive ? ' is-active' : ''}${isDim ? ' is-dim' : ''}`}
                />
              );
            })}

            {nodes.map((node) => {
              const isCore = node.group === 'Profile';
              const isSelected = node.id === selectedId;
              const isDim = groupFilter !== 'All' && node.group !== groupFilter;
              const radius = isCore ? 26 : 16;

              return (
                <g
                  key={node.id}
                  className={`graph-node${isCore ? ' is-core' : ''}${isSelected ? ' is-selected' : ''}${isDim ? ' is-dim' : ''}`}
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
                  <circle r={radius} className="graph-node-ring" />
                  <circle r={isCore ? 6 : 4} className="graph-node-dot" />
                  <text y={radius + 18} className="graph-node-label">
                    {node.label}
                  </text>
                  <text y={radius + 32} className="graph-node-sub">
                    {node.sublabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <aside className="neural-inspector hud-frame" aria-live="polite">
          <span className="hud-corner hud-corner-tl" aria-hidden="true" />
          <span className="hud-corner hud-corner-tr" aria-hidden="true" />
          <span className="hud-corner hud-corner-bl" aria-hidden="true" />
          <span className="hud-corner hud-corner-br" aria-hidden="true" />

          <div>
            <div className="inspector-header">
              <div className="inspector-id">
                <span>{selectedNode.group}</span>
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
                Connected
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

      <div className="neural-quick-rail" aria-label="Quick map buttons">
        {nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            className={`filter-tab${selectedId === node.id ? ' is-active' : ''}`}
            onClick={() => setSelectedId(node.id)}
          >
            {node.label}
          </button>
        ))}
      </div>
    </section>
  );
}
