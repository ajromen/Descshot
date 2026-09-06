import type {OcrResult} from "@/../src-tauri/bindings/OcrResult.ts";

type OcrTextBoxesProps = {
    ocrResults: OcrResult[];
    color: string;
};

export function OcrTextBoxes({ocrResults, color}: OcrTextBoxesProps) {
    return (
        <svg className="absolute inset-0 pointer-events-none" width="100%" height="100%">
            {ocrResults.map((result, ri) => {
                const points = result.bbox.points;

                if (!points) {
                    return null;
                }

                const [topLeft, topRight, bottomRight, bottomLeft,] = points;

                const pointsString = [topLeft, topRight, bottomRight, bottomLeft,]
                    .map(([x, y]) => `${x},${y}`)
                    .join(" ");

                return (
                    <polygon
                        key={ri}
                        points={pointsString}
                        fill="none"
                        stroke={color}
                        strokeWidth="1"
                    />
                );
            })}
        </svg>
    );
}