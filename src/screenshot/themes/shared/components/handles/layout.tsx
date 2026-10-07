import {CSSProperties} from "react";
import {anchorCorners, resizeHandleStylesType} from "@/screenshot/themes/shared/components/handles/handle.tsx";
import {EdgeBox, HandleType, handleKinds} from "@/screenshot/themes/shared/components/handles/kinds.tsx";

export type HandleConfig = {
    borderRadius: number;
    handleWidth: number;
    pillLength: number;
    pillThickness: number;
    handleType: HandleType;
};

export function anchorEdges({length, thickness, offset}: EdgeBox) {
    const horizontal: CSSProperties = {
        position: "absolute",
        width: length,
        height: thickness,
        left: "50%",
        transform: "translateX(-50%)",
    };

    const vertical: CSSProperties = {
        position: "absolute",
        width: thickness,
        height: length,
        top: "50%",
        transform: "translateY(-50%)",
    };

    return {
        top: {...horizontal, top: offset},
        bottom: {...horizontal, bottom: offset},
        left: {...vertical, left: offset},
        right: {...vertical, right: offset},
    };
}

export function buildHandleLayout(config: HandleConfig) {
    const {borderRadius: r, handleWidth: w, pillLength, pillThickness, handleType} = config;
    const kind = handleKinds[handleType];
    const handleSize = kind.size(r, w);

    const resizeHandleStyles: resizeHandleStylesType = {
        ...anchorCorners(handleSize, kind.cornerOffset(r, w, handleSize)),
        ...anchorEdges(kind.edgeBox(pillLength, pillThickness, handleSize)),
    };

    return {handleSize, resizeHandleStyles};
}