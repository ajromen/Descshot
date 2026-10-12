import {useEffect, useState} from "react";
import {fromMaterialIconId, materialCollectionUrl} from "@/screenshot/themes/shared/components/icon/IconProvider.ts";

const CACHE_KEY = "icon-catalog:v1:material";

interface IconCollection {
    uncategorized?: string[];
    categories?: Record<string, string[]>;
}

let catalog: Promise<string[]> | null = null;

function readStored() {
    try {
        const stored = localStorage.getItem(CACHE_KEY);
        const names: string[] | null = stored ? JSON.parse(stored) : null;
        return names?.length ? names : null;
    } catch {
        return null;
    }
}

function writeStored(names: string[]) {
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(names));
    } catch {
        return;
    }
}

async function download() {
    const response = await fetch(materialCollectionUrl);
    if (!response.ok) throw new Error("Material icon collection not found");

    const collection: IconCollection = await response.json();
    const ids = [...(collection.uncategorized ?? []), ...Object.values(collection.categories ?? {}).flat()];
    const names = [...new Set(ids.map(fromMaterialIconId).filter((name): name is string => name !== null))].sort();

    if (names.length === 0) throw new Error("Material icon collection is empty");

    writeStored(names);
    return names;
}

export function loadMaterialIconNames() {
    if (!catalog) {
        const stored = readStored();
        const loading = stored ? Promise.resolve(stored) : download();
        loading.catch(() => {
            catalog = null;
        });
        catalog = loading;
    }
    return catalog;
}

export function useMaterialIconNames(enabled: boolean) {
    const [names, setNames] = useState<string[] | null>(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        if (!enabled || names) return;

        let cancelled = false;
        setFailed(false);

        loadMaterialIconNames()
            .then((loaded) => {
                if (!cancelled) setNames(loaded);
            })
            .catch(() => {
                if (!cancelled) setFailed(true);
            });

        return () => {
            cancelled = true;
        };
    }, [enabled, names]);

    return {names, failed};
}
