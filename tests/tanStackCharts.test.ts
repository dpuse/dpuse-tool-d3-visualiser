// @vitest-environment happy-dom

// ── External Dependencies & Registrations
import { describe, expect, it } from 'vitest';

// ── DPUse Framework
import type { BarChartData } from '@dpuse/dpuse-shared';

// ── Local
import { Tool as D3Tool } from '@/index';

// ── Data ─────────────────────────────────────────────────────────────────────────────────────────────────────────────

const data: BarChartData = {
    categories: ['Q1', 'Q2', 'Q3', 'Q4'],
    series: [
        { name: 'Revenue', values: [30, 200, 100, 400] },
        { name: 'Cost', values: [130, 100, 140, 200] }
    ]
};

// ── Tests ────────────────────────────────────────────────────────────────────────────────────────────────────────────

describe('D3Tool.renderBarChart', () => {
    it('renders an SVG with one bar per category/series combination', async () => {
        const renderTo = document.createElement('div');
        document.body.append(renderTo);

        const view = await new D3Tool().renderBarChart(data, renderTo);

        expect(view.vendorId).toBe('tanstack-charts');
        expect(view.svg.tagName.toLowerCase()).toBe('svg');

        const expectedBarCount = data.categories.length * data.series.length;
        expect(view.svg.querySelectorAll('rect')).toHaveLength(expectedBarCount);
    });

    it('invokes the callback once the initial render completes', async () => {
        const renderTo = document.createElement('div');
        let isCalled = false;

        await new D3Tool().renderBarChart(data, renderTo, undefined, () => {
            isCalled = true;
        });

        expect(isCalled).toBe(true);
    });

    it('resize() and destroy() run without throwing', async () => {
        const renderTo = document.createElement('div');
        const view = await new D3Tool().renderBarChart(data, renderTo);

        expect(() => {
            view.resize();
        }).not.toThrow();
        expect(() => {
            view.destroy();
        }).not.toThrow();
    });
});
