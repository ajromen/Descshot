export type ToastState = { message: string; success: boolean } | null;
type Listener = (state: ToastState) => void;

let state: ToastState = null;
let listeners: Listener[] = [];
let hideTimer: ReturnType<typeof setTimeout> | null = null;

export function showToast(message: string, success: boolean) {
    if (hideTimer) clearTimeout(hideTimer);
    state = { message, success };
    listeners.forEach((l) => l(state));
    hideTimer = setTimeout(() => {
        state = null;
        listeners.forEach((l) => l(state));
    }, 4000);
}

export function subscribeToast(listener: Listener) {
    listeners.push(listener);
    return () => { listeners = listeners.filter((l) => l !== listener); };
}