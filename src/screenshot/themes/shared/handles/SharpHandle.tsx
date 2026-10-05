import {Corner} from "@/screenshot/themes/shared/handles/handle.tsx";
import {UIHandleProps} from "@/screenshot/themes/UIKit.ts";
import {isEdgeCorner, isVerticalEdge} from "@/screenshot/themes/shared/useHandleVisible.ts";
import {cornerFlip} from "@/screenshot/themes/shared/handles/corner.ts";

type SharpHandleProps = {
    corner: Corner;
    handleSettings: UIHandleProps["handleSettings"];
    fill: string;
};

const SHARP_EXTRA = 5;

export const SHARP_EXTRA_SIZE = SHARP_EXTRA;

const cornerShape = (r: number, w: number) => {
    const outer = r + w;
    const size = outer + SHARP_EXTRA;

    const path = [
        `M 0 ${outer}`,
        `A ${outer} ${outer} 0 0 1 ${outer} 0`,
        `H ${size}`,
        `V ${w}`,
        `H ${outer}`,
        `A ${r} ${r} 0 0 0 ${w} ${outer}`,
        `V ${size}`,
        `H 0`,
        "Z",
    ].join(" ");

    return {
        width: size,
        height: size,
        path,
    };
};

const edgeShape = (
    length: number,
    thickness: number,
    vertical: boolean,
) => {
    const path = vertical
        ? `M 0 0 H ${thickness} V ${length} H 0 Z`
        : `M 0 0 H ${length} V ${thickness} H 0 Z`;

    return {
        width: vertical ? thickness : length,
        height: vertical ? length : thickness,
        path,
    };
};

export function SharpHandle({
                                corner,
                                handleSettings,
                                fill,
                            }: SharpHandleProps) {
    const {r, w, pillLength, pillThickness} = handleSettings;

    const {width, height, path} = isEdgeCorner(corner)
        ? edgeShape(
            pillLength,
            pillThickness,
            isVerticalEdge(corner),
        )
        : cornerShape(r, w);

    return (
        <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            style={{
                transform: cornerFlip(corner),
            }}
        >
            <path
                d={path}
                fill={fill}
            />
        </svg>
    );
}