// @vitest-environment happy-dom

// ── External Dependencies & Registrations
import { describe, expect, it } from 'vitest';

// ── DPUse Framework
import type { ErdDiagramData } from '@dpuse/dpuse-shared';

// ── Local
import { Tool as D3Tool } from '@/index';

// ── Data ─────────────────────────────────────────────────────────────────────────────────────────────────────────────

const data: ErdDiagramData = {
    edges: [
        { source: 'organisation', target: 'organisationalUnit' },
        { source: 'organisationalUnit', target: 'organisationalUnit' },
        { source: 'person', target: 'nationality' }
    ],
    nodes: [
        { id: 'organisation', label: 'Organisation', typeId: 'external' },
        { id: 'organisationalUnit', label: 'Organisational Unit', typeId: 'local' },
        { id: 'person', label: 'Person', typeId: 'external' },
        { id: 'nationality', label: 'Nationality', typeId: 'local' }
    ]
};

// ── Tests ────────────────────────────────────────────────────────────────────────────────────────────────────────────

describe('D3Tool.renderErdDiagram', () => {
    it('renders an SVG with one rect and one labelled group per node', async () => {
        const renderTo = document.createElement('div');
        document.body.append(renderTo);

        const view = await new D3Tool().renderErdDiagram(data, renderTo);

        expect(view.vendorId).toBe('d3');
        expect(view.svg.tagName.toLowerCase()).toBe('svg');
        expect(view.svg.querySelectorAll('rect')).toHaveLength(data.nodes.length);

        const labels = Array.from(view.svg.querySelectorAll('text'), (node) => node.textContent);
        expect(labels).toEqual(expect.arrayContaining(data.nodes.map((node) => node.label)));
    });

    it('draws one path per edge, including self-edges', async () => {
        const renderTo = document.createElement('div');
        const view = await new D3Tool().renderErdDiagram(data, renderTo);

        // The arrowhead marker (in <defs>) is also a <path>, so edge paths are counted separately from it.
        const edgePaths = [...view.svg.querySelectorAll('path')].filter((path) => path.closest('defs') == null);
        expect(edgePaths).toHaveLength(data.edges.length);
    });

    it('invokes the callback once the initial render completes', async () => {
        const renderTo = document.createElement('div');
        let isCalled = false;

        await new D3Tool().renderErdDiagram(data, renderTo, undefined, () => {
            isCalled = true;
        });

        expect(isCalled).toBe(true);
    });

    it('resize() redraws into the same container without throwing', async () => {
        const renderTo = document.createElement('div');
        const view = await new D3Tool().renderErdDiagram(data, renderTo);

        expect(() => {
            view.resize();
        }).not.toThrow();
        expect(renderTo.querySelectorAll('svg')).toHaveLength(1);
    });

    it('destroy() leaves the container empty, after a resize too', async () => {
        const renderTo = document.createElement('div');
        const view = await new D3Tool().renderErdDiagram(data, renderTo);
        view.resize();

        view.destroy();

        expect(renderTo.childElementCount).toBe(0);
    });
});
