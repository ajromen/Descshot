import {useEffect, useRef, useState} from "react";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";


// returns left top width height for given quadrilateral
function quadBounds(points: [number, number][]) {
    const xs = points.map(p => p[0]);
    const ys = points.map(p => p[1]);

    const left = Math.min(...xs);
    const top = Math.min(...ys);

    return {left, top, width: Math.max(...xs) - left, height: Math.max(...ys) - top,};
}


function quadAngle(points: [number, number][] | null): number {
    if (!points) return 0;

    const [topLeft, topRight] = points;

    const dx = topRight[0] - topLeft[0];
    const dy = topRight[1] - topLeft[1];

    return Math.atan2(dy, dx) * (180 / Math.PI);
}

type Box = { left: number; top: number; width: number; height: number; };

type Highlight = Box & { angle: number; };

type SpanEntry = {
    el: HTMLSpanElement; // span
    ri: number; // result index
    ci: number; // char index
    box: Box;
    angle: number;
};

export function OcrResultsOverlay() {
    const {showMenu, ocrResults} = useResizableBounds();

    const containerRef = useRef<HTMLDivElement>(null);
    const spansRef = useRef<Map<string, SpanEntry>>(new Map());

    const [highlights, setHighlights] = useState<Highlight[]>([]);

    function forEachSelectedSpan(cb: (entry: SpanEntry) => void): boolean {
        const selection = window.getSelection();

        if (!selection || selection.rangeCount === 0 || selection.isCollapsed || !containerRef.current)
            return false;

        const range = selection.getRangeAt(0);

        if (!containerRef.current.contains(range.commonAncestorContainer))
            return false;

        for (const entry of spansRef.current.values())
            if (range.intersectsNode(entry.el))
                cb(entry);

        return true;
    }

    function recomputeHighlights() {
        const byLine = new Map<number, SpanEntry[]>();

        const ok = forEachSelectedSpan(entry => {
            if (!byLine.has(entry.ri))
                byLine.set(entry.ri, []);

            byLine.get(entry.ri)!.push(entry);
        });

        if (!ok) {
            setHighlights([]);
            return;
        }

        const rects: Highlight[] = [];

        for (const [ri, entries] of byLine) {
            const line = ocrResults[ri];

            if (!line.bbox.points) {
                continue;
            }

            const points = line.bbox.points;
            const [topLeft, topRight, _, bottomLeft] = points;

            // direction
            const dx = topRight[0] - topLeft[0];
            const dy = topRight[1] - topLeft[1];

            const lineLength = Math.sqrt(Math.pow(dx, 2) + Math.pow(dy, 2));

            if (lineLength === 0) {
                continue;
            }

            const ux = dx / lineLength;
            const uy = dy / lineLength;


            const angle =
                Math.atan2(dy, dx) * (180 / Math.PI);


            function projectAlongLine(x: number, y: number) {
                return ((x - topLeft[0]) * ux + (y - topLeft[1]) * uy);
            }

            // get centers
            const projections = entries.map(entry => {
                const centerX =
                    entry.box.left +
                    entry.box.width / 2;

                const centerY =
                    entry.box.top +
                    entry.box.height / 2;

                return {
                    entry, position: projectAlongLine(centerX, centerY),
                };
            });

            // find range
            const start = Math.min(
                ...projections.map(p => p.position)
            );

            const end = Math.max(
                ...projections.map(p => p.position)
            );


            const padding = Math.max(...entries.map(entry => entry.box.width)) / 2;

            const selectionStart = Math.max(0, start - padding);
            const selectionEnd = Math.min(lineLength, end + padding);

            const width = selectionEnd - selectionStart;


            const left = topLeft[0] + ux * selectionStart;
            const top = topLeft[1] + uy * selectionStart;

            const height = Math.hypot(bottomLeft[0] - topLeft[0], bottomLeft[1] - topLeft[1]);

            rects.push({left, top, width, height, angle,});
        }

        setHighlights(rects);
    }

    function getSelectedTextFromModel(): string {
        const byLine = new Map<number, number[]>();

        const ok = forEachSelectedSpan(entry => {
            if (!byLine.has(entry.ri)) {
                byLine.set(entry.ri, []);
            }

            byLine.get(entry.ri)!.push(entry.ci);
        });

        if (!ok) return "";

        return [...byLine.keys()]
            .sort((a, b) => a - b)
            .map(ri => {
                const idxs = byLine.get(ri)!;

                const min = Math.min(...idxs);
                const max = Math.max(...idxs);

                return ocrResults[ri].text.slice(
                    min,
                    max + 1
                );
            })
            .join("\n");
    }

    useEffect(() => {
        const onSelectionChange = () => {
            recomputeHighlights();
        };

        const onCopy = (e: ClipboardEvent) => {
            const text = getSelectedTextFromModel();

            if (!text) return;

            e.preventDefault();

            e.clipboardData?.setData("text/plain", text);
        };

        document.addEventListener("selectionchange", onSelectionChange);
        document.addEventListener("copy", onCopy);

        return () => {
            document.removeEventListener("selectionchange", onSelectionChange);
            document.removeEventListener("copy", onCopy);
        };
    }, [ocrResults]);

    if (!showMenu || ocrResults.length === 0) {
        return null;
    }

    return (
        <div
            ref={containerRef}
            className="absolute inset-0 pointer-events-none z-20"
        >
            {ocrResults.map((result, ri) =>
                result.characters.map((ch, ci) => {
                    if (!ch.points) return null;

                    const box = quadBounds(ch.points);

                    return (<span
                            key={`${ri}-${ci}`}
                            ref={el => {
                                if (el) {
                                    spansRef.current.set(`${ri}-${ci}`, {
                                        el, ri, ci, box, angle: quadAngle(ch.points),
                                    });
                                } else {
                                    spansRef.current.delete(`${ri}-${ci}`);
                                }
                            }}

                            className="ocr-char absolute pointer-events-auto cursor-text select-text"

                            style={{
                                left: box.left,
                                top: box.top,
                                width: box.width,
                                height: box.height,
                                lineHeight: `${box.height}px`,
                                color: "transparent",
                            }}
                        >
                            {ch.character}
                        </span>
                    );
                })
            )}

            {highlights.map((box, i) => (
                <div
                    key={i}
                    className="absolute pointer-events-none"
                    style={{
                        left: box.left,
                        top: box.top,
                        width: box.width,
                        height: box.height,
                        background: "rgba(61,133,224,0.35)",
                        transform: `rotate(${box.angle}deg)`,
                        transformOrigin: "left top",
                    }}
                />
            ))}
        </div>
    );
}