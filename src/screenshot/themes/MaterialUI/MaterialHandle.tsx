import {Corner, HandleIcon} from "@/screenshot/themes/shared/handle.tsx";
import {Material} from "@/screenshot/themes/MaterialUI/variables.ts";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";

const edgeCorners: Corner[] = ["top", "right", "bottom", "left"];
const isEdge = (corner: Corner) => edgeCorners.includes(corner);
const isVertical = (corner: Corner) => corner === "left" || corner === "right";


export function MaterialHandle({corner, show}: { corner: Corner, show: boolean }) {
    if (!show) return null;
    if (Material.handleType == "none") return null;


    const handleColor = "var( --md-ref-palette-primary-98)"

    const {x, y, width, height} = useResizableBounds()

    const touching = {
        top: y === 0,
        bottom: y + height >= window.innerHeight,
        left: x === 0,
        right: x + width >= window.innerWidth,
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
        if (!Material.allAxesResize) return null;
        const vertical = isVertical(corner);
        if (vertical && width < 4 * Material.r + Material.w * 2) {
            return null;
        }
        if (!vertical && width < 4 * Material.r + Material.w * 2) {
            return null;
        }
        return (
            <div
                className=" shadow-md"
                style={{
                    width: vertical ? Material.pillThickness : Material.pillLength,
                    height: vertical ? Material.pillLength : Material.pillThickness,
                    borderRadius: Material.pillThickness / 2,
                    backgroundColor: handleColor,

                }}
            />
        );
    }

    if (Material.handleType == "handle")
        return <HandleIcon corner={corner} r={Material.r} w={Material.w} size={Material.handleSize} show={show}
                           fill={handleColor}/>
    if (Material.handleType == "circle")
        return <div className="rounded-full  shadow-md"
                    style={{
                        width: Material.r + Material.w,
                        height: Material.r + Material.w,
                        backgroundColor: handleColor,

                    }}/>
    return null;
}