import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";

import {UI} from "@/App.tsx";

export function OcrResultsOverlay() {
    const {showMenu, ocrResults} = useResizableBounds();

    if (!showMenu || ocrResults.length === 0) {
        return null;
    }

    console.log(ocrResults)

    return <div className="absolute inset-0 pointer-events-none z-20">
        {ocrResults.map((result, index) => (
            <div
                className="absolute pointer-events-auto cursor-text select-text text-center overflow-hidden"
                key={`${result.bbox.x}-${result.bbox.y}-${index}`}
                style={{
                    left: result.bbox.x,
                    top: result.bbox.y,
                    width: result.bbox.width,
                    height: result.bbox.height,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: Math.max(
                        4,
                        Math.min(
                            result.bbox.height * 0.85,
                            result.bbox.width / Math.max(result.text.length * 0.6, 1),
                        ),
                    ),

                }}>

                <UI.OcrBoxContainer>{result.text}</UI.OcrBoxContainer>
            </div>
        ))}
    </div>
}