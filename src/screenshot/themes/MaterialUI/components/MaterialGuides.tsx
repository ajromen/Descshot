import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {useEffect, useState} from "react";

export function MaterialGuides({showGuides}: { showGuides: boolean }) {
    const guidesColor = "color-mix(in srgb, var(--md-sys-color-secondary) 20%, transparent)";

    const {width, height, x, y, hidden} = useResizableBounds();

    const [mousePosition, setMousePosition] = useState({x: 0, y: 0,});

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            setMousePosition({x: event.clientX, y: event.clientY,});
        };
        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    if (!showGuides) {
        return null;
    }

    return (
        <div className="absolute inset-0 pointer-events-none">

            {!hidden && (<>
                {/*left*/}
                <div className="absolute top-0 bottom-0 border-l border-dashed"
                     style={{left: x, borderColor: guidesColor,}}/>
                {/*right*/}
                <div className="absolute top-0 bottom-0 border-l border-dashed"
                     style={{left: x + width, borderColor: guidesColor,}}/>
                {/*top*/}
                <div className="absolute left-0 right-0 border-t border-dashed"
                     style={{top: y, borderColor: guidesColor,}}/>
                {/*bottom*/}
                <div className="absolute left-0 right-0 border-t border-dashed"
                     style={{top: y + height, borderColor: guidesColor,}}/>
            </>)}


            {hidden && (
                <>
                    {/*vertical*/}
                    <div className="absolute top-0 bottom-0 border-l border-dashed"
                         style={{left: mousePosition.x, borderColor: guidesColor,}}/>
                    {/*horizontal*/}
                    <div className="absolute left-0 right-0 border-t border-dashed"
                         style={{top: mousePosition.y, borderColor: guidesColor,}}/>
                </>
            )}
        </div>
    );
}