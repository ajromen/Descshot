import {useEffect, useState} from "react";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";

interface GuidesProps {
    showGuides: boolean;
    color: string;
}

function VerticalLine({left, color}: { left: number; color: string }) {
    return <div className="absolute top-0 bottom-0 border-l border-dashed" style={{left, borderColor: color}}/>;
}

function HorizontalLine({top, color}: { top: number; color: string }) {
    return <div className="absolute left-0 right-0 border-t border-dashed" style={{top, borderColor: color}}/>;
}

export function Guides({showGuides, color}: GuidesProps) {
    const {width, height, x, y, hidden} = useResizableBounds();
    const [mousePosition, setMousePosition] = useState({x: 0, y: 0});

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            setMousePosition({x: event.clientX, y: event.clientY});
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
            {hidden ? (
                <>
                    <VerticalLine left={mousePosition.x} color={color}/>
                    <HorizontalLine top={mousePosition.y} color={color}/>
                </>
            ) : (
                <>
                    <VerticalLine left={x} color={color}/>
                    <VerticalLine left={x + width} color={color}/>
                    <HorizontalLine top={y} color={color}/>
                    <HorizontalLine top={y + height} color={color}/>
                </>
            )}
        </div>
    );
}
