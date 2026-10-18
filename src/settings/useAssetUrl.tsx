import { useEffect, useState } from "react";
import { convertFileSrc, invoke } from "@tauri-apps/api/core";

export async function loadImageBlobUrl(path: string) {
    await invoke("allow_image_asset", { path });
    const response = await fetch(convertFileSrc(path));
    if (!response.ok) {
        throw new Error(`failed to load ${path}: ${response.status}`);
    }
    return URL.createObjectURL(await response.blob());
}

export function useAssetUrl(path: string | null | undefined) {
    const [url, setUrl] = useState<string | null>(null);

    useEffect(() => {
        if (!path) {
            setUrl(null);
            return;
        }

        let cancelled = false;
        let objectUrl: string | null = null;

        loadImageBlobUrl(path)
            .then((next) => {
                if (cancelled) {
                    URL.revokeObjectURL(next);
                    return;
                }
                objectUrl = next;
                setUrl(next);
            })
            .catch(() => !cancelled && setUrl(null));

        return () => {
            cancelled = true;
            if (objectUrl) URL.revokeObjectURL(objectUrl);
        };
    }, [path]);

    return url;
}