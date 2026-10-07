import {useEffect, useSyncExternalStore} from "react";
import {iconProviders, IconSet} from "@/screenshot/themes/shared/components/icon/IconProvider.ts";

const CACHE_VERSION = 1;

const memory = new Map<string, string>();
const pending = new Map<string, Promise<void>>();
const listeners = new Set<() => void>();

const keyOf = (set: IconSet, name: string) => `icon:v${CACHE_VERSION}:${set}:${name}`;

function readStored(key: string) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

function writeStored(key: string, svg: string) {
    try {
        localStorage.setItem(key, svg);
    } catch {
        return;
    }
}

function lookup(key: string) {
    if (!memory.has(key)) {
        const stored = readStored(key);
        if (stored) memory.set(key, stored);
    }
    return memory.get(key);
}

async function download(set: IconSet, name: string, key: string) {
    const response = await fetch(iconProviders[set].url(name));
    if (!response.ok) throw new Error(`Icon ${set}:${name} not found`);
    const svg = await response.text();
    if (!svg.trimStart().startsWith("<svg")) throw new Error(`Icon ${set}:${name} is not an SVG`);
    memory.set(key, svg);
    writeStored(key, svg);
    listeners.forEach((listener) => listener());
}

export function loadIcon(set: IconSet, name: string) {
    const key = keyOf(set, name);
    if (lookup(key) || pending.has(key)) return;
    const request = download(set, name, key)
        .catch(() => undefined)
        .finally(() => pending.delete(key));
    pending.set(key, request);
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export function useIcon(set: IconSet, name: string) {
    const svg = useSyncExternalStore(subscribe, () => lookup(keyOf(set, name)));
    useEffect(() => {
        if (!svg) loadIcon(set, name);
    }, [set, name, svg]);
    return svg;
}