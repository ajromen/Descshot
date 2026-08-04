import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {Rnd} from "react-rnd";
import {Corner} from "@/screenshot/themes/shared/handle.tsx";
import React, {ReactNode} from "react";
import {HandleSettings} from "@/screenshot/themes/UIKit.ts";

export interface HandleProps {
    corner: Corner;
    r: number;
    w: number;
    size: number;
    show: boolean
}

interface ResizableSelectionProps {
    Handle: React.FC<HandleProps>,
    borderRadius: number,
    handleSettings: HandleSettings,
    children: ReactNode
}


export function ResizableSelection({Handle, borderRadius, handleSettings, children,}: ResizableSelectionProps) {
    const {
        x, y, setPosition,
        hidden,
        width, height, setSize,
        setMenuVisibility,
    } = useResizableBounds();

    const handlesFit = width >= handleSettings.handleSize * 2 - 8 && height >= handleSettings.handleSize * 2 - 8;

    const r = borderRadius;
    const w = handleSettings.handleWidth;
    const s = handleSettings.handleSize;

    return <>{!hidden &&
        <Rnd
            position={{x, y}}
            size={{width, height}}
            maxWidth={screen.width}
            maxHeight={screen.height}
            bounds="parent"
            onDrag={(_, data) => setPosition(data.x, data.y)}
            onResize={(_, __, ref, ___, position) => {
                setSize(ref.offsetWidth, ref.offsetHeight);
                setMenuVisibility(false);
                setPosition(position.x, position.y);
            }}
            onResizeStop={() => setMenuVisibility(true)}
            onDragStart={() => setMenuVisibility(false)}
            onDragStop={() => setMenuVisibility(true)}
            resizeHandleStyles={handleSettings.resizeHandleStyles}
            resizeHandleComponent={{
                topLeft: <Handle corner="topLeft" r={r} w={w} size={s} show={handlesFit}/>,
                topRight: <Handle corner="topRight" r={r} w={w} size={s} show={handlesFit}/>,
                bottomLeft: <Handle corner="bottomLeft" r={r} w={w} size={s} show={handlesFit}/>,
                bottomRight: <Handle corner="bottomRight" r={r} w={w} size={s} show={handlesFit}/>,
                top: <Handle corner="top" r={r} w={w} size={s} show={handlesFit}/>,
                right: <Handle corner="right" r={r} w={w} size={s} show={handlesFit}/>,
                bottom: <Handle corner="bottom" r={r} w={w} size={s} show={handlesFit}/>,
                left: <Handle corner="left" r={r} w={w} size={s} show={handlesFit}/>
            }}>
            {children}
        </Rnd>}
    </>
}