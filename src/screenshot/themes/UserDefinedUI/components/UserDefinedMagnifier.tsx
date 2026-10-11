import {useMagnifier} from "@/screenshot/themes/shared/useMagnifier.ts";
import {classNames} from "@/screenshot/themes/UserDefinedUI/classNames.ts";

export function UserDefinedMagnifier() {
    const {size, gap, visible, anchorRef, boxRef, canvasRef} = useMagnifier();

    if (!visible) return null;

    return (
        <div ref={anchorRef} className="pointer-events-none fixed left-0 top-0 z-20">
            <div
                ref={boxRef}
                className={classNames.magnifier}
                style={{width: size, height: size, transform: `translate(${gap}px, ${gap}px)`}}
            >
                <canvas ref={canvasRef} width={size} height={size} className={classNames.magnifierCanvas}/>
            </div>
        </div>
    );
}
