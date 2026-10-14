import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";
import {useScreenshotImageStore} from "@/screenshot/stores/ScreenshotImageStore.ts";

const SCRIM_SPREAD_PX = 9999;

interface OverlayBackgroundProps {
    borderRadius: number,
    showBlurred: boolean,
}

interface SelectionCutoutProps {
    imageUrl: string,
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
}

function SelectionCutout({imageUrl, x, y, width, height, radius}: SelectionCutoutProps) {
    return (
        <div
            className="absolute overflow-hidden pointer-events-none"
            style={{
                left: x,
                top: y,
                width,
                height,
                borderRadius: radius,
                boxShadow: `0 0 0 ${SCRIM_SPREAD_PX}px var(--theme-overlay-bg)`,
            }}
        >
            <img
                src={imageUrl}
                alt=""
                className="absolute max-w-none object-cover"
                style={{left: -x, top: -y, width: "100vw", height: "100vh"}}
            />
        </div>
    );
}

export function OverlayBackground({borderRadius, showBlurred}: OverlayBackgroundProps) {
    const {x, y, hidden, width, height, showMenu} = useResizableBounds();
    const {imageUrl, blurredUrl} = useScreenshotImageStore();
    const ctrlPressed = useKeyPressedStore(state => state.ctrlPressed);

    if (imageUrl == "") return null;

    const radius = Math.max(0, Math.min(ctrlPressed ? 0 : borderRadius, width / 2, height / 2));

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
                alt=""
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                style={{opacity: !hidden && showMenu ? 1 : 0, willChange: "opacity"}}
            />
        )}

        {!hidden && (
            <SelectionCutout imageUrl={imageUrl} x={x} y={y} width={width} height={height} radius={radius}/>
        )}
    </>;
}