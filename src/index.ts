// TODO: See https://d3-graph-gallery.com/index.html.

// ── DPUse Framework
import type { BarChartData, BarChartVisualiserInterface, ChordDiagramData, ChordDiagramOptions } from '@dpuse/dpuse-shared';
import type { ChordDiagramVisualiserInterface, ErdDiagramData, ErdDiagramOptions, ErdDiagramVisualiserInterface } from '@dpuse/dpuse-shared';
import type { InteractiveNetworkDiagramView, NetworkDiagramData, NetworkDiagramOptions } from '@dpuse/dpuse-shared';
import type { NetworkDiagramVisualiserInterface, SankeyDiagramData, SankeyDiagramOptions } from '@dpuse/dpuse-shared';
import type { SankeyDiagramVisualiserInterface, TreeDiagramNode, TreeDiagramOptions } from '@dpuse/dpuse-shared';
import type { TreeDiagramVisualiserInterface, VisualiserView } from '@dpuse/dpuse-shared';

// ── Types ────────────────────────────────────────────────────────────────────────────────────────────────────────────

export interface D3View extends VisualiserView {
    svg: SVGSVGElement;
}

export interface D3NetworkView extends D3View, InteractiveNetworkDiagramView {}

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

const D3_ID = 'd3';

// ── Tools ────────────────────────────────────────────────────────────────────────────────────────────────────────────

export class Tool
    implements
        BarChartVisualiserInterface,
        ChordDiagramVisualiserInterface,
        ErdDiagramVisualiserInterface,
        NetworkDiagramVisualiserInterface<InteractiveNetworkDiagramView>,
        SankeyDiagramVisualiserInterface,
        TreeDiagramVisualiserInterface
{
    // Actions - Render bar chart using TanStack Charts (pre-alpha as of 0.6.4 - its vanilla-DOM mountChart() API is undocumented and may change).
    async renderBarChart(data: BarChartData, renderTo: HTMLElement, _options?: never, callback?: () => void): Promise<D3View> {
        const { renderTanStackCharts } = await import('@/tanStackCharts');
        const handle = renderTanStackCharts(data, renderTo);
        callback?.();
        return {
            destroy: handle.destroy,
            resize: handle.resize,
            get svg() {
                return handle.svg;
            },
            vendorId: 'tanstack-charts'
        };
    }

    // Actions - Render chord diagram (Unovis).
    async renderChordDiagram(data: ChordDiagramData, renderTo: HTMLElement, options?: ChordDiagramOptions, callback?: () => void): Promise<D3View> {
        const { renderChordDiagram } = await import('@/chordDiagram');
        const handle = renderChordDiagram(data, renderTo, options);
        callback?.();
        return {
            destroy: handle.destroy,
            resize: handle.resize,
            get svg() {
                return handle.svg;
            },
            vendorId: 'unovis'
        };
    }

    // Actions - Render ERD diagram.
    async renderErdDiagram(data: ErdDiagramData, renderTo: HTMLElement, options?: ErdDiagramOptions, callback?: () => void): Promise<D3View> {
        const { renderErdDiagram } = await import('@/erdDiagram');
        const handle = renderErdDiagram(data, renderTo, options);
        callback?.();
        return {
            destroy: handle.destroy,
            resize: handle.resize,
            get svg() {
                return handle.svg;
            },
            vendorId: D3_ID
        };
    }

    // Actions - Render network diagram.
    async renderNetworkDiagram(data: NetworkDiagramData, renderTo: HTMLElement, options?: NetworkDiagramOptions, callback?: () => void): Promise<D3NetworkView> {
        const { renderNetworkDiagram } = await import('@/networkDiagram');
        const handle = renderNetworkDiagram(data, renderTo, options);
        callback?.();
        return {
            destroy: handle.destroy,
            fitView: handle.fitView,
            resize: handle.resize,
            get svg() {
                return handle.svg;
            },
            triggerAutoLayout: handle.triggerAutoLayout,
            update: handle.update,
            vendorId: D3_ID,
            zoomBy: handle.zoomBy
        };
    }

    // Actions - Render Sankey diagram.
    async renderSankeyDiagram(data: SankeyDiagramData, renderTo: HTMLElement, options?: SankeyDiagramOptions, callback?: () => void): Promise<D3View> {
        const { renderSankeyDiagram } = await import('@/sankeyDiagram');
        const handle = renderSankeyDiagram(data, renderTo, options);
        callback?.();
        return {
            destroy: handle.destroy,
            resize: handle.resize,
            get svg() {
                return handle.svg;
            },
            vendorId: D3_ID
        };
    }

    // Actions - Render tree diagram.
    async renderTreeDiagram(data: TreeDiagramNode, renderTo: HTMLElement, options?: TreeDiagramOptions, callback?: () => void): Promise<D3View> {
        const { renderTreeDiagram } = await import('@/treeDiagram');
        const handle = renderTreeDiagram(data, renderTo, options);
        callback?.();
        return {
            destroy: handle.destroy,
            resize: handle.resize,
            get svg() {
                return handle.svg;
            },
            vendorId: D3_ID
        };
    }
}
