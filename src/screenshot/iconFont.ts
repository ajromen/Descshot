// setup/iconFont.ts
import {useEffect, useState} from "react";

const iconFont = new FontFace(
    "Material Symbols Rounded",
    "url(/fonts/MaterialSymbolsRounded-subset.woff2)",
    { weight: "100 700" }
);

let loadPromise: Promise<FontFace> | null = null;

export function startIconFontLoad() {
    if (!loadPromise) {
        loadPromise = iconFont.load().then((loaded) => {
            document.fonts.add(loaded);
            return loaded;
        });
    }
    return loadPromise;
}

export function iconFontReady() {
    return loadPromise ?? startIconFontLoad();
}

const PROBE = '24px "Material Symbols Rounded"';

export function useIconFontReady() {
    const [ready, setReady] = useState(() => document.fonts.check(PROBE));

    useEffect(() => {
        if (ready) return;
        let cancelled = false;
        iconFontReady().then(() => {
            if (!cancelled) {
                setReady(true);
                console.log("font ready at", performance.now());
            }
        });
        return () => { cancelled = true; };
    }, [ready]);

    return ready;
}