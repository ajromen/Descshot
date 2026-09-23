import {useEffect, useLayoutEffect, useRef} from "react";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";
import {useScreenshotImageStore} from "@/screenshot/stores/ScreenshotImageStore.ts";
import {getHandlePoint, useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {drawMagnifier, resolveMagnifierOffset} from "@/screenshot/themes/shared/magnifierMath.ts";

const SIZE = 128;
const ZOOM = 4;
const GAP = 20;

export function MaterialMagnifier() {
    const ctrlPressed = useKeyPressedStore(state => state.ctrlPressed);
    const imageUrl = useScreenshotImageStore(state => state.imageUrl);
    const {x, y, width, height, activeHandle, showMenu} = useResizableBounds();

    const anchorRef = useRef<HTMLDivElement>(null);
    const boxRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imgRef = useRef<HTMLImageElement | null>(null);
    const mouse = useRef({x: -1000, y: -1000});
    const updateRef = useRef(() => {});

    function update() {
        const anchor = anchorRef.current;
        const box = boxRef.current;
        const ctx = canvasRef.current?.getContext("2d");
        if (!anchor || !box || !ctx) return;

        const point = activeHandle
            ? getHandlePoint(activeHandle, {x, y, width, height})
            : mouse.current;

        anchor.style.transform = `translate(${point.x}px, ${point.y}px)`;

        const offset = resolveMagnifierOffset(point, SIZE, GAP);
        box.style.transform = `translate(${offset.x}px, ${offset.y}px)`;

        drawMagnifier(ctx, imgRef.current, point, SIZE, ZOOM);
    }

    useLayoutEffect(() => {
        updateRef.current = update;
        update();
    });

    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            mouse.current = {x: e.clientX, y: e.clientY};
            updateRef.current();
        };
        window.addEventListener("mousemove", onMove);
        return () => window.removeEventListener("mousemove", onMove);
    }, []);

    useEffect(() => {
        if (!imageUrl) return;
        const img = new Image();
        img.onload = () => {
            imgRef.current = img;
            updateRef.current();
        };
        img.src = imageUrl;
        return () => {
            img.onload = null;
            imgRef.current = null;
        };
    }, [imageUrl]);

    if (!ctrlPressed || !imageUrl || showMenu) return null;

    return (
        <div ref={anchorRef} className="pointer-events-none fixed left-0 top-0 z-20">
            <div
                ref={boxRef}
                className="relative overflow-hidden"
                style={{
                    width: SIZE,
                    height: SIZE,
                    backgroundColor: "var(--md-sys-color-surface-container)",
                    boxShadow: "var(--md-sys-elevation-level1)",
                    transform: `translate(${GAP}px, ${GAP}px)`,
                    transition: "transform 200ms cubic-bezier(0.2, 0, 0, 1)",
                }}
            >
                <canvas ref={canvasRef} width={SIZE} height={SIZE} style={{display: "block"}}/>
                <div className="absolute inset-0 "
                     style={{boxShadow: "inset 0 0 0 1px var(--md-sys-color-outline)"}}/>
            </div>
        </div>
    );
}