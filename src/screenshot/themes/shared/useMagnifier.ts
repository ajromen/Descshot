import {useEffect, useLayoutEffect, useRef} from "react";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";
import {useScreenshotImageStore} from "@/screenshot/stores/ScreenshotImageStore.ts";
import {getHandlePoint, useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {drawMagnifier, resolveMagnifierOffset} from "@/screenshot/themes/shared/magnifierMath.ts";

interface MagnifierOptions {
    size?: number;
    zoom?: number;
    gap?: number;
}

export function useMagnifier({size = 128, zoom = 4, gap = 20}: MagnifierOptions = {}) {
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

        const offset = resolveMagnifierOffset(point, size, gap);
        box.style.transform = `translate(${offset.x}px, ${offset.y}px)`;

        drawMagnifier(ctx, imgRef.current, point, size, zoom);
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

    return {
        size,
        gap,
        anchorRef,
        boxRef,
        canvasRef,
        visible: ctrlPressed && Boolean(imageUrl) && !showMenu,
    };
}
