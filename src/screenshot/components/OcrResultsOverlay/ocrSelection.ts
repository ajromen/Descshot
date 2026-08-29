import {OcrResult} from "../../../../src-tauri/bindings/OcrResult.ts";
import {Box} from "@/screenshot/components/OcrResultsOverlay/ocrGeometry.ts";

export type SpanEntry = {
    el: HTMLSpanElement;
    ri: number;
    ci: number;
    box: Box;
};

export function getSelectedSpans(container: HTMLElement, spans: Map<string, SpanEntry>,): SpanEntry[] {
    const selection = window.getSelection();

    if (!selection || selection.rangeCount === 0 || selection.isCollapsed)
        return [];

    const range = selection.getRangeAt(0);

    if (!container.contains(range.commonAncestorContainer)) {
        return [];
    }

    const selected: SpanEntry[] = [];

    for (const entry of spans.values())
        if (range.intersectsNode(entry.el))
            selected.push(entry);

    return selected;
}

export function getSelectedTextFromModel(ocrResults: OcrResult[], selectedSpans: SpanEntry[],): string {
    const byLine = new Map<number, number[]>();

    for (const entry of selectedSpans) {
        if (!byLine.has(entry.ri)) {
            byLine.set(entry.ri, []);
        }

        byLine.get(entry.ri)!.push(entry.ci);
    }

    return [...byLine.keys()].sort((a, b) => a - b).map(ri => {
        const indices = byLine.get(ri)!;

        const min = Math.min(...indices);
        const max = Math.max(...indices);

        return ocrResults[ri].text.slice(min, max + 1,);
    })
        .join("\n");
}