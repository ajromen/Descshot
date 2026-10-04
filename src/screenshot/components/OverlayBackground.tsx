import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";
import {useScreenshotImageStore} from "@/screenshot/stores/ScreenshotImageStore.ts";
import {useViewport} from "@/screenshot/stores/ViewportStore.ts";

interface ResizableSelectionProps {
    borderRadius: number,
    showBlurred: boolean,
}

interface Cutout {
    x: number;
    y: number;
    width: number;
    height: number;
    radius: number;
}


function getClipPath(cutout: Cutout, viewportWidth: number, viewportHeight: number) {
    const {x, y, width, height} = cutout;
    const rad = Math.max(0, Math.min(cutout.radius, width / 2, height / 2));

    return `path(evenodd, "M0,0 H${viewportWidth} V${viewportHeight} H0 Z M${x + rad},${y} H${x + width - rad} A${rad},${rad} 0 0 1 ${x + width},${y + rad} V${y + height - rad} A${rad},${rad} 0 0 1 ${x + width - rad},${y + height} H${x + rad} A${rad},${rad} 0 0 1 ${x},${y + height - rad} V${y + rad} A${rad},${rad} 0 0 1 ${x + rad},${y} Z")`;
}

export function OverlayBackground({borderRadius, showBlurred}: ResizableSelectionProps) {
    const {x, y, hidden, width, height, showMenu} = useResizableBounds();
    const {imageUrl, blurredUrl} = useScreenshotImageStore();
    const {width: viewportWidth, height: viewportHeight} = useViewport();
    const ctrlPressed = useKeyPressedStore(state => state.ctrlPressed);
    console.log("showBlurred: ", showBlurred);

    if (imageUrl == "") return null;

    const clipPath = getClipPath(
        {x, y, width, height, radius: ctrlPressed ? 0 : borderRadius},
        viewportWidth,
        viewportHeight,
    );

    return <>
        <img
            src={imageUrl}
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            onMouseDown={(e) => e.preventDefault()}
            onContextMenu={(e) => e.preventDefault()}
        />

        {blurredUrl && showBlurred && (
            <img
                src={blurredUrl}
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                    clipPath,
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
                    clipPath,
                    backgroundColor: "var(--theme-overlay-bg)",
                }}
            />
        )}
    </>;
}