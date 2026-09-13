import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";
import {useScreenshotImageStore} from "@/screenshot/stores/ScreenshotImageStore.ts";

interface ResizableSelectionProps {
    borderRadius: number,
}

function getClipPath(x: number, y: number, width: number, height: number, radius: number) {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const rad = Math.max(0, Math.min(radius, width / 2, height / 2));
    return `path(evenodd, "M0,0 H${W} V${H} H0 Z M${x + rad},${y} H${x + width - rad} A${rad},${rad} 0 0 1 ${x + width},${y + rad} V${y + height - rad} A${rad},${rad} 0 0 1 ${x + width - rad},${y + height} H${x + rad} A${rad},${rad} 0 0 1 ${x},${y + height - rad} V${y + rad} A${rad},${rad} 0 0 1 ${x + rad},${y} Z")`;
}

export function OverlayBackground({borderRadius}: ResizableSelectionProps) {
    const {x, y, hidden, width, height, showMenu} = useResizableBounds();
    const {imageUrl, blurredUrl} = useScreenshotImageStore();
    const ctrlPressed = useKeyPressedStore(state => state.ctrlPressed);

    if (imageUrl == "") return null;

    return <>
        <img
            src={imageUrl}
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            onMouseDown={(e) => e.preventDefault()}
            onContextMenu={(e) => e.preventDefault()}
        />

        {blurredUrl && (
            <img
                src={blurredUrl}
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                    clipPath: getClipPath(x, y, width, height, ctrlPressed ? 0 : borderRadius),
                    opacity: !hidden && showMenu ? 1 : 0,
                    willChange: "opacity",
                    pointerEvents: "none",
                }}
            />
        )}

        {!hidden && (
            <div
                className="absolute inset-0 bg-black/10"
                style={{
                    clipPath: getClipPath(x, y, width, height, ctrlPressed ? 0 : borderRadius),
                    backgroundColor: "var(--theme-overlay-bg)",
                }}
            />
        )}
    </>;
}