import {ReactNode} from "react";
import {HandleIcon} from "@/screenshot/themes/shared/components/handles/handle.tsx";
import {UIHandleProps} from "@/screenshot/themes/UIKit.ts";
import {isEdgeCorner, isVerticalEdge} from "@/screenshot/themes/shared/useHandleVisible.ts";
import {SHARP_EXTRA_SIZE, SharpHandle} from "@/screenshot/themes/shared/components/handles/SharpHandle.tsx";
import {TRAPEZOID_EXTRA, TrapezoidHandle} from "@/screenshot/themes/shared/components/handles/TrapezoidHandle.tsx";
import {PacmanHandle} from "@/screenshot/themes/shared/components/handles/PacmanHandle.tsx";

const OFF = 12;
const RND_HANDLE_OVERHANG = 10;
const EDGE_OVERLAP = 2;
const HANDLE_HIT_PADDING = 8;

export type HandleType = UIHandleProps["handleSettings"]["handleType"];

export type EdgeBox = {
    length: number;
    thickness: number;
    offset: number;
};

type HandleRenderProps = UIHandleProps & {
    color: string;
};

type HandleRenderer = (props: HandleRenderProps) => ReactNode;

type HandleKind = {
    size: (r: number, w: number) => number;
    cornerOffset: (r: number, w: number, size: number) => number;
    edgeBox: (pillLength: number, pillThickness: number, size: number) => EdgeBox;
    render: HandleRenderer;
};

const defaultSize = (r: number, w: number) => r + w + 4;
const defaultOffset = (_r: number, w: number) => OFF - w - RND_HANDLE_OVERHANG;
const centeredOffset = (_r: number, _w: number, size: number) => -size / 2;

const pillEdgeBox = (pillLength: number, pillThickness: number): EdgeBox => ({
    length: pillLength,
    thickness: pillThickness,
    offset: -pillThickness + EDGE_OVERLAP,
});

const centeredEdgeBox = (_pillLength: number, _pillThickness: number, size: number): EdgeBox => ({
    length: size,
    thickness: size,
    offset: -size / 2,
});

const pill: HandleRenderer = ({corner, handleSettings, color}) => {
    const vertical = isVerticalEdge(corner);

    return (
        <div
            style={{
                width: vertical ? handleSettings.pillThickness : handleSettings.pillLength,
                height: vertical ? handleSettings.pillLength : handleSettings.pillThickness,
                borderRadius: handleSettings.pillThickness / 2,
                backgroundColor: color,
            }}
        />
    );
};

const withPillEdges = (cornerRenderer: HandleRenderer): HandleRenderer => props =>
    isEdgeCorner(props.corner) ? pill(props) : cornerRenderer(props);

const defineKind = (
    render: HandleRenderer,
    overrides: Partial<Omit<HandleKind, "render">> = {},
): HandleKind => ({
    size: defaultSize,
    cornerOffset: defaultOffset,
    edgeBox: pillEdgeBox,
    render,
    ...overrides,
});

export const handleKinds: Record<HandleType, HandleKind> = {
    rounded: defineKind(withPillEdges(({corner, show, handleSettings, color}) => (
        <HandleIcon corner={corner} r={handleSettings.r} w={handleSettings.w} size={handleSettings.handleSize}
                    show={show} fill={color}/>
    ))),
    trapezoid: defineKind(({corner, handleSettings, color}) => (
        <TrapezoidHandle corner={corner} handleSettings={handleSettings} fill={color}/>
    ), {size: (r, w) => r + w + TRAPEZOID_EXTRA}),

    sharp: defineKind(({corner, handleSettings, color}) => (
        <SharpHandle corner={corner} handleSettings={handleSettings} fill={color}/>
    ), {size: (r, w) => r + w + SHARP_EXTRA_SIZE,}),

    circle: defineKind(({handleSettings, color}) => (
        <div className="flex h-full w-full items-center justify-center">
            <div className="rounded-full"
                 style={{width: handleSettings.w * 2, height: handleSettings.w * 2, backgroundColor: color,}}/>
        </div>
    ), {
        size: (_r, w) => w * 2 + HANDLE_HIT_PADDING,
        cornerOffset: centeredOffset,
        edgeBox: centeredEdgeBox,
    }),

    square: defineKind(({handleSettings, color}) => (
        <div className="flex h-full w-full items-center justify-center">
            <div style={{width: handleSettings.w * 2, height: handleSettings.w * 2, backgroundColor: color,}}/>
        </div>
    ), {
        size: (_r, w) => w * 2 + HANDLE_HIT_PADDING,
        cornerOffset: centeredOffset,
        edgeBox: centeredEdgeBox,
    }),

    rounded_square: defineKind(({handleSettings, color}) => (
        <div className="flex h-full w-full items-center justify-center">
            <div style={{
                width: handleSettings.w * 2,
                height: handleSettings.w * 2,
                backgroundColor: color,
                borderRadius: handleSettings.r
            }}/>
        </div>
    ), {
        size: (_r, w) => w * 2 + HANDLE_HIT_PADDING,
        cornerOffset: centeredOffset,
        edgeBox: centeredEdgeBox,
    }),

    pacman: defineKind(({corner, handleSettings, color}) => (
        <PacmanHandle
            corner={corner}
            handleSettings={handleSettings}
            fill={color}
        />
    ), {
        size: (r, w) => Math.max(r, w) * 2,
        cornerOffset: centeredOffset,
        edgeBox: centeredEdgeBox,
    }),

    none: defineKind(() => null, {size: () => 0}),
};