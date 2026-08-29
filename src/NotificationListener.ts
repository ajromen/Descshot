// NotificationListener.tsx
import { listen } from '@tauri-apps/api/event';
import type { Notification } from '../src-tauri/bindings/Notification.ts';
import { useEffect } from "react";
import { showToast } from "@/screenshot/notificationStore.ts";

export function NotificationListener() {
    useEffect(() => {
        const unlisten = listen<Notification>('notification://', (event) => {
            console.log('notification', event, event.payload);
            showToast(event.payload.message, event.payload.success);
        });
        return () => {
            unlisten.then(f => f());
        };
    }, []);

    return null;
}