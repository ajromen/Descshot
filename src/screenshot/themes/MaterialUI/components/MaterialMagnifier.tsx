import {useMagnifier} from "@/screenshot/themes/shared/useMagnifier.ts";

export function MaterialMagnifier() {
    const {size, gap, visible, anchorRef, boxRef, canvasRef} = useMagnifier();

    if (!visible) return null;

    return (
        <div ref={anchorRef} className="pointer-events-none fixed left-0 top-0 z-20">
            <div
                ref={boxRef}
                className="relative overflow-hidden"
                style={{
                    width: size,
                    height: size,
                    backgroundColor: "var(--md-sys-color-surface-container)",
                    boxShadow: "var(--md-sys-elevation-level1)",
                    transform: `translate(${gap}px, ${gap}px)`,
                    transition: "transform 200ms cubic-bezier(0.2, 0, 0, 1)",
                }}
            >
                <canvas ref={canvasRef} width={size} height={size} style={{display: "block"}}/>
                <div className="absolute inset-0 "
                     style={{boxShadow: "inset 0 0 0 1px var(--md-sys-color-outline)"}}/>
            </div>
        </div>
    );
}
