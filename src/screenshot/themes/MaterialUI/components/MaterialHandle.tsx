import {HandleIcon} from "@/screenshot/themes/shared/handle.tsx";
import {UIHandleProps} from "@/screenshot/themes/UIKit.ts";
import {isEdgeCorner, isVerticalEdge, useHandleVisible} from "@/screenshot/themes/shared/useHandleVisible.ts";

const handleColor = "var(--md-sys-color-secondary)";

export function MaterialHandle({corner, show, handleSettings}: UIHandleProps) {
    const visible = useHandleVisible(corner, show, handleSettings);

    if (!visible) return null;

    if (isEdgeCorner(corner)) {
        const vertical = isVerticalEdge(corner);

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
        return <HandleIcon corner={corner} r={handleSettings.r} w={handleSettings.w} size={handleSettings.handleSize}
                           show={show} fill={handleColor}/>
    if (handleSettings.handleType == "circle")
        return <div className="rounded-full  shadow-md"
                    style={{
                        width: handleSettings.r + handleSettings.w,
                        height: handleSettings.r + handleSettings.w,
                        backgroundColor: handleColor,
                    }}/>
    return null;
}
