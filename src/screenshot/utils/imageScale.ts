import {useScreenshotImageStore} from "@/screenshot/stores/ScreenshotImageStore.ts";
import {OcrResult} from "../../../src-tauri/bindings/OcrResult.ts";

export interface Rect {
    x: number;
    y: number;
    width: number;
    height: number;
}

export interface ImageScale {
    x: number;
    y: number;
}

type Quad = NonNullable<OcrResult["bbox"]["points"]>;

let cache: { url: string; scale: ImageScale } | null = null;

function readImageSize(url: string): Promise<{ width: number; height: number }> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve({width: img.naturalWidth, height: img.naturalHeight});
        img.onerror = reject;
        img.src = url;
    });
}

export async function getImageScale(): Promise<ImageScale> {
    const {imageUrl} = useScreenshotImageStore.getState();

    if (cache?.url === imageUrl) {
        return cache.scale;
    }

    const {width, height} = await readImageSize(imageUrl);
    const scale = {x: width / window.innerWidth, y: height / window.innerHeight};
    cache = {url: imageUrl, scale};

    return scale;
}

export function toImageRect(rect: Rect, scale: ImageScale): Rect {
    const left = Math.max(0, Math.round(rect.x * scale.x));
    const top = Math.max(0, Math.round(rect.y * scale.y));
    const right = Math.round((rect.x + rect.width) * scale.x);
    const bottom = Math.round((rect.y + rect.height) * scale.y);

    return {x: left, y: top, width: right - left, height: bottom - top};
}

function toViewportQuad(quad: Quad | null, scale: ImageScale): Quad | null {
    if (!quad) {
        return null;
    }

    return quad.map(([x, y]) => [x / scale.x, y / scale.y]) as Quad;
}

export function toViewportOcrResult(result: OcrResult, scale: ImageScale): OcrResult {
    const {bbox} = result;

    return {
        ...result,
        bbox: {
            ...bbox,
            x: bbox.x / scale.x,
            y: bbox.y / scale.y,
            width: bbox.width / scale.x,
            height: bbox.height / scale.y,
            points: toViewportQuad(bbox.points, scale),
        },
        characters: result.characters.map(ch => ({...ch, points: toViewportQuad(ch.points, scale)})),
    };
}
