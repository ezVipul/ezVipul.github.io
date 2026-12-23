import { useMemo, useState } from 'react';
import { portfolio, type NeuralNode } from '../data/portfolio';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';

interface NeuralMapViewProps {
  onExitToStandard: (sectionId?: string) => void;
  onOpenProject: (projectId: string) => void;
}

export function NeuralMapView({ onExitToStandard, onOpenProject }: NeuralMapViewProps) {
  const [selectedId, setSelectedId] = useState<string>('vipul_core');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const nodes = portfolio.neuralNodes;
  const nodeMap = useMemo(() => {
    const map = new Map<string, NeuralNode>();
    nodes.forEach((node) => map.set(node.id, node));
    return map;
  }, [nodes]);

  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ key: string; from: NeuralNode; to: NeuralNode }> = [];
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

  const handleAction = (node: NeuralNode) => {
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
    <section className="neural-shell" aria-label="Interactive Neural Map">
      <div className="neural-topbar">
        <span>
          <strong>NEURAL_MAP</strong> // {nodes.length}_NODES_ONLINE · SELECT ANY NODE TO INSPECT
        </span>
        <button
          type="button"
          className="nav-bracket-link"
          style={{ color: 'var(--accent)' }}
          onClick={() => onExitToStandard()}
        >
          [ SWITCH_TO_STANDARD_VIEW ]
        </button>
      </div>

      <div className="neural-workspace">
        <div className="neural-canvas-wrap">
          <svg
            className="neural-svg"
            viewBox="0 0 1000 580"
            role="img"
            aria-label="Interactive node graph connecting Vipul Kumar's education, projects, skills, and links"
          >
            {/* Subtle concentric telemetry rings */}
            <circle cx="500" cy="295" r="115" fill="none" stroke="rgba(34,211,238,0.08)" strokeDasharray="4 6" />
            <circle cx="500" cy="295" r="225" fill="none" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 8" />
            <circle cx="500" cy="295" r="345" fill="none" stroke="rgba(255,255,255,0.035)" />

            {/* Edges */}
            {edges.map(({ key, from, to }) => {
              const isActive = from.id === activeNodeId || to.id === activeNodeId;
              return (
                <line
                  key={key}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  className={`graph-edge${isActive ? ' is-active' : ''}`}
                />
              );
            })}

            {/* Nodes */}
            {nodes.map((node) => {
              const isCore = node.group === 'CORE';
              const isSelected = node.id === selectedId;
              const radius = isCore ? 26 : 16;

              return (
                <g
                  key={node.id}
                  className={`graph-node${isCore ? ' is-core' : ''}${isSelected ? ' is-selected' : ''}`}
                  transform={`translate(${node.x}, ${node.y})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.label}: ${node.sublabel}`}
                  aria-pressed={isSelected}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedId(node.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                >
                  <circle r={radius} className="graph-node-ring" />
                  <circle r={isCore ? 5.5 : 3.5} className="graph-node-dot" />
                  <text y={radius + 17} className="graph-node-label">
                    {node.label}
                  </text>
                  <text y={radius + 31} className="graph-node-sub">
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
                <span>NODE: {selectedNode.group}</span>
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
                Connected Nodes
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
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => handleAction(selectedNode)}
            >
              [ {selectedNode.action.label} ]
              {selectedNode.action.type === 'external' ? (
                <ArrowUpRightIcon size={13} />
              ) : (
                <ArrowRightIcon size={13} />
              )}
            </button>
          )}
        </aside>
      </div>

      <div className="neural-quick-rail" aria-label="Quick node selector">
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
