import {Corner} from "@/screenshot/themes/shared/components/handles/handle.tsx";
import {UIHandleProps} from "@/screenshot/themes/UIKit.ts";
import {isEdgeCorner, isVerticalEdge} from "@/screenshot/themes/shared/useHandleVisible.ts";
import {cornerFlip} from "@/screenshot/themes/shared/components/handles/corner.ts";

type TrapezoidHandleProps = {
    corner: Corner;
    handleSettings: UIHandleProps["handleSettings"];
    fill: string;
};

const STRAIGHT = 4;
const SLANT = 10;

export const TRAPEZOID_EXTRA = STRAIGHT + SLANT;

const cornerShape = (r: number, w: number) => {
    const outer = r + w;
    const outerEnd = outer + STRAIGHT;
    const size = outer + TRAPEZOID_EXTRA;

    const path = [
        `M 0 ${outer}`,
        `A ${outer} ${outer} 0 0 1 ${outer} 0`,
        `H ${outerEnd}`,
        `L ${size} ${w}`,
        `H ${outer}`,
        `A ${r} ${r} 0 0 0 ${w} ${outer}`,
        `V ${size}`,
        `L 0 ${outerEnd}`,
        "Z",
    ].join(" ");

    return {width: size, height: size, path};
};

const edgeShape = (length: number, thickness: number, vertical: boolean) => {
    const path = vertical
        ? `M 0 ${SLANT} V ${length - SLANT} L ${thickness} ${length} V 0 Z`
        : `M ${SLANT} 0 H ${length - SLANT} L ${length} ${thickness} H 0 Z`;

    return {
        width: vertical ? thickness : length,
        height: vertical ? length : thickness,
        path,
    };
};

export function TrapezoidHandle({corner, handleSettings, fill}: TrapezoidHandleProps) {
    const {width, height, path} = isEdgeCorner(corner)
        ? edgeShape(handleSettings.pillLength, handleSettings.pillThickness, isVerticalEdge(corner))
        : cornerShape(handleSettings.r, handleSettings.w);

    return (
        <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            style={{transform: cornerFlip(corner)}}
        >
            <path d={path} fill={fill}/>
        </svg>
    );
}