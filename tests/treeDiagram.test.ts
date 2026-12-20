// @vitest-environment happy-dom

// ── External Dependencies & Registrations
import { describe, expect, it } from 'vitest';

// ── DPUse Framework
import type { TreeDiagramNode } from '@dpuse/dpuse-shared';

// ── Local
import { Tool as D3Tool } from '@/index';

// ── Data ─────────────────────────────────────────────────────────────────────────────────────────────────────────────

const data: TreeDiagramNode = {
    id: 'geography',
    label: 'Geography',
    children: [
        {
            id: 'europe',
            label: 'Europe',
            children: [
                { id: 'unitedKingdom', label: 'United Kingdom' },
                { id: 'germany', label: 'Germany' }
            ]
        },
        { id: 'northAmerica', label: 'North America' }
    ]
};

const NODE_COUNT = 5; // geography, europe, unitedKingdom, germany, northAmerica
const LINK_COUNT = 4;

// ── Tests ────────────────────────────────────────────────────────────────────────────────────────────────────────────

describe('D3Tool.renderTreeDiagram', () => {
    it('renders an SVG with one rect and one labelled group per node, one path per link', async () => {
        const renderTo = document.createElement('div');
        document.body.append(renderTo);

        const view = await new D3Tool().renderTreeDiagram(data, renderTo);

        expect(view.vendorId).toBe('d3');
        expect(view.svg.tagName.toLowerCase()).toBe('svg');
        expect(view.svg.querySelectorAll('rect')).toHaveLength(NODE_COUNT);
        expect(view.svg.querySelectorAll('path')).toHaveLength(LINK_COUNT);

        const labels = Array.from(view.svg.querySelectorAll('text'), (node) => node.textContent);
        expect(labels).toEqual(expect.arrayContaining(['Geography', 'Europe', 'United Kingdom', 'Germany', 'North America']));
    });

    it('invokes the callback once the initial render completes', async () => {
        const renderTo = document.createElement('div');
        let isCalled = false;

        await new D3Tool().renderTreeDiagram(data, renderTo, undefined, () => {
            isCalled = true;
        });

        expect(isCalled).toBe(true);
    });

    it('resize() redraws into the same container without throwing', async () => {
        const renderTo = document.createElement('div');
        const view = await new D3Tool().renderTreeDiagram(data, renderTo);

        expect(() => {
            view.resize();
        }).not.toThrow();
        expect(renderTo.querySelectorAll('svg')).toHaveLength(1);
    });

    it('destroy() leaves the container empty, after a resize too', async () => {
        const renderTo = document.createElement('div');
        const view = await new D3Tool().renderTreeDiagram(data, renderTo);
        view.resize();

        view.destroy();

        expect(renderTo.childElementCount).toBe(0);
    });
});
