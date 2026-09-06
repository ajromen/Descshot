import {OcrResult} from "@/../../src-tauri/bindings/OcrResult.ts";
import {SpanEntry} from "@/screenshot/components/OcrResultsOverlay/ocrSelection.ts";
import {quadAngle, Box} from "@/screenshot/components/OcrResultsOverlay/ocrGeometry.ts";

export type Highlight = Box & { angle: number; };

type OcrHighlightsProps = {
    ocrResults: OcrResult[];
    selectedSpans: SpanEntry[];
    color: string;
};

export function OcrHighlights({ocrResults, selectedSpans, color}: OcrHighlightsProps) {
    const highlights = createHighlights(ocrResults, selectedSpans,);

    return (<>
            {highlights.map((box, i) => (
                <div
                    key={i}
                    className="absolute pointer-events-none"
                    style={{
                        left: box.left,
                        top: box.top,
                        width: box.width,
                        height: box.height,
                        background: color,
                        transform: `rotate(${box.angle}deg)`,
                        transformOrigin: "left top",
                    }}
                />
            ))}
        </>
    );
}

function createHighlights(ocrResults: OcrResult[], selectedSpans: SpanEntry[],): Highlight[] {
    const byLine = new Map<number, SpanEntry[]>();

    for (const entry of selectedSpans) {
        if (!byLine.has(entry.ri)) {
            byLine.set(entry.ri, []);
        }

        byLine.get(entry.ri)!.push(entry);
    }

    const highlights: Highlight[] = [];

    for (const [ri, entries] of byLine) {
        const line = ocrResults[ri];

        if (!line.bbox.points)
            continue;


        const [topLeft, topRight, _bottomRight, bottomLeft,] = line.bbox.points;
        const dx = topRight[0] - topLeft[0];
        const dy = topRight[1] - topLeft[1];
        const lineLength = Math.hypot(dx, dy);

        if (lineLength === 0)
            continue;

        const ux = dx / lineLength;
        const uy = dy / lineLength;

        const angle = quadAngle(line.bbox.points,);

        function projectAlongLine(x: number, y: number,) {
            return ((x - topLeft[0]) * ux + (y - topLeft[1]) * uy);
        }

        const projections = entries.map(entry => {
            const centerX = entry.box.left + entry.box.width / 2;
            const centerY = entry.box.top + entry.box.height / 2;

            return projectAlongLine(centerX, centerY,);
        });

        const start = Math.min(...projections,);
        const end = Math.max(...projections,);

        const padding = Math.max(...entries.map(entry => entry.box.width,),) / 2;

        const selectionStart = Math.max(0, start - padding,);
        const selectionEnd = Math.min(lineLength, end + padding,);

        const width = selectionEnd - selectionStart;

        const left = topLeft[0] + ux * selectionStart;
        const top = topLeft[1] + uy * selectionStart;

        const height = Math.hypot(bottomLeft[0] - topLeft[0], bottomLeft[1] - topLeft[1],);

        highlights.push({left, top, width, height, angle,});
    }

    return highlights;
}