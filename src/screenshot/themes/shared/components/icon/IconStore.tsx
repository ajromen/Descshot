import {useEffect, useSyncExternalStore} from "react";
import {iconProviders, IconSet} from "@/screenshot/themes/shared/components/icon/IconProvider.ts";

const CACHE_VERSION = 1;
const MAX_CONCURRENT_REQUESTS = 6;
const MAX_ATTEMPTS = 3;
const RETRY_DELAY_MS = 400;

class IconNotFoundError extends Error {}

const memory = new Map<string, string>();
const pending = new Map<string, Promise<void>>();
const listeners = new Set<() => void>();
const waiting: (() => void)[] = [];
let activeRequests = 0;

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

function limitConcurrency<T>(task: () => Promise<T>) {
    return new Promise<T>((resolve, reject) => {
        const run = () => {
            activeRequests++;
            task()
                .then(resolve, reject)
                .finally(() => {
                    activeRequests--;
                    waiting.shift()?.();
                });
        };

        if (activeRequests < MAX_CONCURRENT_REQUESTS) run();
        else waiting.push(run);
    });
}

async function fetchSvg(set: IconSet, name: string) {
    const response = await fetch(iconProviders[set].url(name));
    if (response.status === 404) throw new IconNotFoundError(`Icon ${set}:${name} not found`);
    if (!response.ok) throw new Error(`Icon ${set}:${name} failed with ${response.status}`);
    const svg = await response.text();
    if (!svg.trimStart().startsWith("<svg")) throw new Error(`Icon ${set}:${name} is not an SVG`);
    return svg;
}

async function download(set: IconSet, name: string, key: string) {
    for (let attempt = 1; ; attempt++) {
        try {
            const svg = await limitConcurrency(() => fetchSvg(set, name));
            memory.set(key, svg);
            writeStored(key, svg);
            listeners.forEach((listener) => listener());
            return;
        } catch (error) {
            if (error instanceof IconNotFoundError || attempt >= MAX_ATTEMPTS) throw error;
            await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS * attempt));
        }
    }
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
