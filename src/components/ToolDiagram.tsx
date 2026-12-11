import React from 'react';
import { PrincipleDomain } from '../data/toolsData';
import { HighlightPoint } from './diagrams/DiagramPrimitives';
import { LeverDiagrams } from './diagrams/LeverDiagrams';
import { PulleyDiagrams } from './diagrams/PulleyDiagrams';
import { WheelSlopeDiagrams } from './diagrams/WheelSlopeDiagrams';

interface ToolDiagramProps {
  toolId: string;
  domain: PrincipleDomain;
  progress: number;
  showOverlay?: boolean;
  highlightedPoint?: HighlightPoint;
  compact?: boolean;
}

export const ToolDiagram: React.FC<ToolDiagramProps> = ({
  toolId,
  domain,
  progress,
  showOverlay = true,
  highlightedPoint = null,
  compact = false,
}) => {
  const effectiveOverlay = compact ? false : showOverlay;
  const effectiveHighlight = compact ? null : highlightedPoint;

  return (
    <svg
      viewBox="0 0 560 340"
      className={`w-full h-full select-none ${compact ? '' : 'blueprint-grid rounded-xl'}`}
      role="img"
      aria-label={`${toolId} 机械原理动态示意图`}
    >
      {domain === 'lever' && (
        <LeverDiagrams
          toolId={toolId}
          progress={progress}
          showOverlay={effectiveOverlay}
          highlightedPoint={effectiveHighlight}
        />
      )}
      {domain === 'pulley' && (
        <PulleyDiagrams
          toolId={toolId}
          progress={progress}
          showOverlay={effectiveOverlay}
          highlightedPoint={effectiveHighlight}
        />
      )}
      {(domain === 'wheel-axle' || domain === 'inclined-plane') && (
        <WheelSlopeDiagrams
          toolId={toolId}
          progress={progress}
          showOverlay={effectiveOverlay}
          highlightedPoint={effectiveHighlight}
        />
      )}
    </svg>
  );
};
