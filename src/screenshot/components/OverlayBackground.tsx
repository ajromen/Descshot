import {settings} from "@/screenshot/settings.ts";
import {convertFileSrc} from "@tauri-apps/api/core";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {useEffect, useState} from "react";
import {listen} from "@tauri-apps/api/event";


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
    const {
        x, y,
        hidden,
        width, height,
        showMenu
    } = useResizableBounds();

    const [imageVersion, setImageVersion] = useState(0);

    useEffect(() => {
        let unlisten: (() => void) | undefined;

        listen("screenshot-updated", () => {
            setImageVersion(v => v + 1);
        }).then(fn => {
            unlisten = fn;
        });

        return () => {
            unlisten?.();
        };
    }, []);

    return <>
        <img
            src={`${convertFileSrc(settings!.screenshot_tmp_location)}?v=${imageVersion}`}
            className="absolute inset-0 w-full h-full object-cover "
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            onMouseDown={(e) => e.preventDefault()}
            onContextMenu={(e) => e.preventDefault()}
        />

        {!hidden && (<>
            {showMenu && <img
                src={`${convertFileSrc(settings!.screenshot_blurred_tmp_location)}?v=${imageVersion}`}
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                    clipPath: getClipPath(x, y, width, height, borderRadius),
                }}
            />}

            <div className="absolute inset-0 bg-black/10"
                 style={{
                     clipPath: getClipPath(x, y, width, height, borderRadius),
                     backgroundColor: "var(--theme-overlay-bg)"
                 }}/>
        </>)}
    </>;
}