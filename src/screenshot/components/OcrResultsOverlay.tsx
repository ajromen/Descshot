import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";

// import {UI} from "@/App.tsx";


function quadBounds(points: [number, number][]) {
    const xs = points.map(p => p[0]);
    const ys = points.map(p => p[1]);
    const left = Math.min(...xs), top = Math.min(...ys);
    return { left, top, width: Math.max(...xs) - left, height: Math.max(...ys) - top };
}

export function OcrResultsOverlay() {
    const {showMenu, ocrResults} = useResizableBounds();

    if (!showMenu || ocrResults.length === 0) {
        return null;
    }

    console.log(ocrResults)

    return <div className="absolute inset-0 pointer-events-none z-20">
        {ocrResults.map((result, ri) =>
            result.characters.map((ch, ci) => {
                if (!ch.points) return null;
                const { left, top, width, height } = quadBounds(ch.points);
                return (
                    <span
                        key={`${ri}-${ci}`}
                        className="absolute pointer-events-auto cursor-text select-text"
                        style={{
                            left, top, width, height,
                            fontSize: height / 0.7,
                            lineHeight: `${height}px`,
                        }}
                    >
                    {ch.character}
                </span>
                );
            })
        )}
    </div>;
}