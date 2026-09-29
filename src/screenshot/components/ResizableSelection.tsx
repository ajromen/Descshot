import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {Rnd} from "react-rnd";
import React, {ReactNode} from "react";
import {HandleSettings, UIHandleProps} from "@/screenshot/themes/UIKit.ts";
import {useViewport} from "@/screenshot/stores/ViewportStore.ts";

interface ResizableSelectionProps {
    Handle: React.FC<UIHandleProps>,
    borderRadius: number,
    handleSettings: HandleSettings,
    children: ReactNode
}

export function ResizableSelection({Handle, handleSettings, children,}: ResizableSelectionProps) {
    const {
        x, y, setPosition,
        hidden,
        width, height, setSize,
        setMenuVisibility,
        setActiveHandle,
    } = useResizableBounds();
    const viewport = useViewport();
    const handlesFit = width >= handleSettings.handleSize * 2 - 8 && height >= handleSettings.handleSize * 2 - 8;


    return <>{!hidden &&
        <Rnd
            position={{x, y}}
            size={{width, height}}
            maxWidth={viewport.width}
            maxHeight={viewport.height}
            bounds="parent"
            onDrag={(_, data) => setPosition(data.x, data.y)}
            onResize={(_, __, ref, ___, position) => {
                setSize(ref.offsetWidth, ref.offsetHeight);
                setMenuVisibility(false);
                setPosition(position.x, position.y);
            }}
            onResizeStart={(_, dir) => setActiveHandle(dir)}
            onResizeStop={() => {
                setActiveHandle(null);
                setMenuVisibility(true);
            }}
            onDragStart={() => setMenuVisibility(false)}
            onDragStop={() => setMenuVisibility(true)}
            resizeHandleStyles={handleSettings.resizeHandleStyles}
            resizeHandleComponent={{
                topLeft: <Handle corner="topLeft" handleSettings={handleSettings} show={handlesFit}/>,
                topRight: <Handle corner="topRight" handleSettings={handleSettings} show={handlesFit}/>,
                bottomLeft: <Handle corner="bottomLeft" handleSettings={handleSettings} show={handlesFit}/>,
                bottomRight: <Handle corner="bottomRight" handleSettings={handleSettings} show={handlesFit}/>,
                top: <Handle corner="top" handleSettings={handleSettings} show={handlesFit}/>,
                right: <Handle corner="right" handleSettings={handleSettings} show={handlesFit}/>,
                bottom: <Handle corner="bottom" handleSettings={handleSettings} show={handlesFit}/>,
                left: <Handle corner="left" handleSettings={handleSettings} show={handlesFit}/>
            }}>
            {children}
        </Rnd>}
    </>
}