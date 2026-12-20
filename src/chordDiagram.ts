// ── External Dependencies & Registrations
import { ChordDiagram, type GraphData, SingleContainer } from '@unovis/ts';

// ── DPUse Framework
import type { ChordDiagramData, ChordDiagramLink, ChordDiagramNode, ChordDiagramOptions } from '@dpuse/dpuse-shared';

// ── Local
import { categoricalColor, INK } from '@/palette';

// ── Types ────────────────────────────────────────────────────────────────────────────────────────────────────────────

export interface ChordDiagramRenderHandle {
    destroy: () => void;
    resize: () => void;
    svg: SVGSVGElement;
}

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

const DEFAULT_NODE_WIDTH = 16;
const DEFAULT_PAD_ANGLE = 0.02;

// ── Actions ──────────────────────────────────────────────────────────────────────────────────────────────────────────

export function renderChordDiagram(data: ChordDiagramData, renderTo: HTMLElement, options: ChordDiagramOptions = {}): ChordDiagramRenderHandle {
    const colorModeId = options.colorModeId ?? 'light';
    const ink = INK[colorModeId];

    const chordDiagram = new ChordDiagram<ChordDiagramNode, ChordDiagramLink>({
        linkColor: (link) =>
            categoricalColor(
                data.nodes.findIndex((node) => node.id === link.source),
                colorModeId
            ),
        nodeColor: (_node, index) => categoricalColor(index, colorModeId),
        nodeLabel: (node) => ('label' in node ? node.label : node.key),
        nodeLabelColor: ink.primary,
        nodeWidth: options.nodeWidth ?? DEFAULT_NODE_WIDTH,
        padAngle: options.padAngle ?? DEFAULT_PAD_ANGLE
    });

    const graphData: GraphData<ChordDiagramNode, ChordDiagramLink> = { links: data.links, nodes: data.nodes };
    const container = new SingleContainer<GraphData<ChordDiagramNode, ChordDiagramLink>>(renderTo, { component: chordDiagram }, graphData);

    return {
        destroy: () => {
            container.destroy();
        },
        resize: () => {
            void container.render();
        },
        get svg() {
            return container.element;
        }
    };
}
