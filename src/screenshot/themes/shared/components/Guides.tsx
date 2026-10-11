import {useEffect, useState} from "react";
import {cn} from "cn";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";

interface GuidesProps {
    showGuides: boolean;
    color?: string;
    lineClassName?: string;
}

interface LineProps {
    color?: string;
    className?: string;
}

function VerticalLine({left, color, className}: LineProps & { left: number }) {
    return <div className={cn("absolute top-0 bottom-0 border-l border-dashed", className)}
                data-orientation="vertical" style={{left, borderColor: color}}/>;
}

function HorizontalLine({top, color, className}: LineProps & { top: number }) {
    return <div className={cn("absolute left-0 right-0 border-t border-dashed", className)}
                data-orientation="horizontal" style={{top, borderColor: color}}/>;
}

export function Guides({showGuides, color, lineClassName}: GuidesProps) {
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
                    <VerticalLine left={mousePosition.x} color={color} className={lineClassName}/>
                    <HorizontalLine top={mousePosition.y} color={color} className={lineClassName}/>
                </>
            ) : (
                <>
                    <VerticalLine left={x} color={color} className={lineClassName}/>
                    <VerticalLine left={x + width} color={color} className={lineClassName}/>
                    <HorizontalLine top={y} color={color} className={lineClassName}/>
                    <HorizontalLine top={y + height} color={color} className={lineClassName}/>
                </>
            )}
        </div>
    );
}
