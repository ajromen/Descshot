import {settings} from "@/screenshot/settings.ts";
import {convertFileSrc} from "@tauri-apps/api/core";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {useEffect, useRef, useState} from "react";
import {listen} from "@tauri-apps/api/event";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";

interface ResizableSelectionProps {
    borderRadius: number,
}

function getClipPath(x: number, y: number, width: number, height: number, radius: number) {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const rad = Math.max(0, Math.min(radius, width / 2, height / 2));
    return `path(evenodd, "M0,0 H${W} V${H} H0 Z M${x + rad},${y} H${x + width - rad} A${rad},${rad} 0 0 1 ${x + width},${y + rad} V${y + height - rad} A${rad},${rad} 0 0 1 ${x + width - rad},${y + height} H${x + rad} A${rad},${rad} 0 0 1 ${x},${y + height - rad} V${y + rad} A${rad},${rad} 0 0 1 ${x + rad},${y} Z")`;
}

async function loadAsBlobUrl(path: string): Promise<string> {
    const res = await fetch(convertFileSrc(path), {cache: "no-store"});
    const blob = await res.blob();
    return URL.createObjectURL(blob);
}

export function OverlayBackground({borderRadius}: ResizableSelectionProps) {
    const {x, y, hidden, width, height, showMenu} = useResizableBounds();
    const [imageUrl, setImageUrl] = useState<string>("");
    const [blurredUrl, setBlurredUrl] = useState<string>("");
    const urlsRef = useRef<{ img?: string; blurred?: string }>({});
    const ctrlPressed = useKeyPressedStore(state => state.ctrlPressed);

    useEffect(() => {
        console.log("OverlayBackground MOUNT");
        let cancelled = false;

        const refresh = async () => {
            const [imgUrl, blurUrl] = await Promise.all([
                loadAsBlobUrl(settings!.screenshot_tmp_location),
                loadAsBlobUrl(settings!.screenshot_blurred_tmp_location),
            ]);

            if (cancelled) {
                URL.revokeObjectURL(imgUrl);
                URL.revokeObjectURL(blurUrl);
                return;
            }

            if (urlsRef.current.img) {
                URL.revokeObjectURL(urlsRef.current.img);
            }

            if (urlsRef.current.blurred) {
                URL.revokeObjectURL(urlsRef.current.blurred);
            }

            urlsRef.current = {
                img: imgUrl,
                blurred: blurUrl,
            };

            setImageUrl(imgUrl);
            setBlurredUrl(blurUrl);
        };

        refresh();

        let unlisten: (() => void) | undefined;

        listen("screenshot-updated", refresh).then(fn => {
            unlisten = fn;
        });

        return () => {
            cancelled = true;
            unlisten?.();

            if (urlsRef.current.img) {
                URL.revokeObjectURL(urlsRef.current.img);
            }

            if (urlsRef.current.blurred) {
                URL.revokeObjectURL(urlsRef.current.blurred);
            }
        };
    }, []);

    if (imageUrl == "") {
        return null;
    }

    return <>
        <img
            src={imageUrl}
            className="absolute inset-0 w-full h-full object-cover "
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            onMouseDown={(e) => e.preventDefault()}
            onContextMenu={(e) => e.preventDefault()}
        />
        {!hidden && (<>
            {showMenu && <img
                src={blurredUrl}
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                    clipPath: getClipPath(x, y, width, height, ctrlPressed ? 0 : borderRadius),
                }}
            />}
            <div className="absolute inset-0 bg-black/10"
                 style={{
                     clipPath: getClipPath(x, y, width, height, ctrlPressed ? 0 : borderRadius),
                     backgroundColor: "var(--theme-overlay-bg)"
                 }}/>
        </>)}
    </>;
}