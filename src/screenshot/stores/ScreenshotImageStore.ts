import {create} from "zustand";
import {settings} from "@/screenshot/settings.ts";
import {convertFileSrc} from "@tauri-apps/api/core";
import {listen} from "@tauri-apps/api/event";

interface ScreenshotImageState {
    imageUrl: string;
    blurredUrl: string;
}

export const useScreenshotImageStore = create<ScreenshotImageState>(() => ({
    imageUrl: "",
    blurredUrl: "",
}));

const current: { img?: string; blurred?: string } = {};
let initialized = false;

async function loadAsBlobUrl(path: string): Promise<string> {
    const res = await fetch(convertFileSrc(path), {cache: "no-store"});
    const blob = await res.blob();
    return URL.createObjectURL(blob);
}

async function refresh(loadBlur: boolean) {
    if (!settings) return;

    const [imgUrl, blurUrl] = await Promise.all([
        loadAsBlobUrl(settings.screenshot_tmp_location),
        loadBlur ? loadAsBlobUrl(settings.screenshot_blurred_tmp_location) : "",
    ]);

    if (current.img) URL.revokeObjectURL(current.img);
    if (current.blurred) URL.revokeObjectURL(current.blurred);
    current.img = imgUrl;
    current.blurred = blurUrl;

    useScreenshotImageStore.setState({imageUrl: imgUrl, blurredUrl: blurUrl});
}

export function initScreenshotImageStore(loadBlur: boolean): Promise<void> {
    if (initialized) return Promise.resolve();
    initialized = true;

    listen("screenshot-updated", () => {
        refresh(loadBlur).catch(console.error);
    });

    return refresh(loadBlur);
}