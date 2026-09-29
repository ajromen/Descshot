import {Corner, HandleIcon} from "@/screenshot/themes/shared/handle.tsx";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {UIHandleProps} from "@/screenshot/themes/UIKit.ts";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";
import {useViewport} from "@/screenshot/stores/ViewportStore.ts";

const edgeCorners: Corner[] = ["top", "right", "bottom", "left"];
const isEdge = (corner: Corner) => edgeCorners.includes(corner);
const isVertical = (corner: Corner) => corner === "left" || corner === "right";


export function MaterialHandle({corner, show, handleSettings}: UIHandleProps) {
    const {x, y, width, height} = useResizableBounds()
    const ctrlPressed = useKeyPressedStore(state => state.ctrlPressed);
    const viewport = useViewport();

    if (!show) return null;
    if (handleSettings.handleType == "none") return null;
    if(ctrlPressed) return null;

    const handleColor = "var(--md-sys-color-secondary)"

    const touching = {
        top: y === 0,
        bottom: y + height >= viewport.height,
        left: x === 0,
        right: x + width >= viewport.width,
    };

    const hiddenByEdge: Record<Corner, boolean> = {
        top: touching.top,
        right: touching.right,
        bottom: touching.bottom,
        left: touching.left,
        topLeft: touching.top && touching.left,
        topRight: touching.top && touching.right,
        bottomLeft: touching.bottom && touching.left,
        bottomRight: touching.bottom && touching.right,
    };


    if (hiddenByEdge[corner]) {
        return null;
    }

    if (isEdge(corner)) {
        if (!handleSettings.allAxesResize) return null;
        const vertical = isVertical(corner);
        const size = vertical ? height : width;

        if (size < 4 * handleSettings.r + handleSettings.w * 2) {
            return null;
        }
        return (
            <div
                className=" shadow-md"
                style={{
                    width: vertical ? handleSettings.pillThickness : handleSettings.pillLength,
                    height: vertical ? handleSettings.pillLength : handleSettings.pillThickness,
                    borderRadius: handleSettings.pillThickness / 2,
                    backgroundColor: handleColor,
                    filter: "drop-shadow(0 2px 3px rgba(0, 0, 0, 0.35))",
                }}
            />
        );
    }

    if (handleSettings.handleType == "handle")
        return <HandleIcon corner={corner} r={handleSettings.r} w={handleSettings.w} size={handleSettings.handleSize} show={show}
                           fill={handleColor}/>
    if (handleSettings.handleType == "circle")
        return <div className="rounded-full  shadow-md"
                    style={{
                        width: handleSettings.r + handleSettings.w,
                        height: handleSettings.r + handleSettings.w,
                        backgroundColor: handleColor,

                    }}/>
    return null;
}