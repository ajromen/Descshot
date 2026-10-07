import {Corner} from "@/screenshot/themes/shared/components/handles/handle.tsx";
import {UIHandleProps} from "@/screenshot/themes/UIKit.ts";
import {isEdgeCorner, isVerticalEdge} from "@/screenshot/themes/shared/useHandleVisible.ts";
import {cornerFlip} from "@/screenshot/themes/shared/components/handles/corner.ts";

type PacmanHandleProps = {
    corner: Corner;
    handleSettings: UIHandleProps["handleSettings"];
    fill: string;
};


const cornerShape = (radius: number, borderRadius: number) => {
    const r = Math.min(borderRadius, radius);

    const path = [
        `M ${radius} 0`,
        `A ${radius} ${radius} 0 1 0 0 ${radius}`,
        `L 0 ${r}`,
        `A ${r} ${r} 0 0 1 ${r} 0`,
        `L ${radius} 0`,
        "Z",
    ].join(" ");

    return {
        width: radius * 2,
        height: radius * 2,
        viewBox: `${-radius} ${-radius} ${radius * 2} ${radius * 2}`,
        path,
    };
};
const edgeShape = (radius: number, vertical: boolean) => {
    const diameter = radius * 2;

    if (!vertical) {
        return {
            width: diameter,
            height: diameter,
            viewBox: `${-radius} ${-radius} ${diameter} ${diameter}`,
            path: [
                `M ${-radius} 0`,
                `A ${radius} ${radius} 0 0 1 ${radius} 0`,
                "Z",
            ].join(" "),
        };
    }

    return {
        width: diameter,
        height: diameter,
        viewBox: `${-radius} ${-radius} ${diameter} ${diameter}`,
        path: [
            `M 0 ${-radius}`,
            `A ${radius} ${radius} 0 0 0 0 ${radius}`,
            "Z",
        ].join(" "),
    };
};

export function PacmanHandle({corner, handleSettings, fill,}: PacmanHandleProps) {
    const {r, w} = handleSettings;
    const radius = Math.max(r, w);

    const shape = isEdgeCorner(corner)
        ? edgeShape(radius, isVerticalEdge(corner))
        : cornerShape(radius, r);

    return (
        <svg
            width={shape.width}
            height={shape.height}
            viewBox={shape.viewBox}
            style={{transform: cornerFlip(corner), overflow: "visible",}}
        >
            <path d={shape.path} fill={fill}/>
        </svg>
    );
}